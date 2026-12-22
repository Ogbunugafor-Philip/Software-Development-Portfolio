import streamlit as st
from hubspot import HubSpot
from hubspot.crm.deals import ApiException
import pandas as pd
from datetime import datetime, timedelta
import plotly.express as px
import plotly.graph_objects as go

# ============================================================================
# PAGE SETUP
# ============================================================================
st.set_page_config(page_title="Velocity CRM Pro", layout="wide")
st.title("🚀 Velocity CRM Pro")
st.caption("Intelligent Sales Pipeline & Analytics System")

# ============================================================================
# SECURE CONNECTION
# ============================================================================
try:
    access_token = st.secrets["HUBSPOT_TOKEN"]
    client = HubSpot(access_token=access_token)
    st.success("✅ Connected to HubSpot")
except Exception as e:
    st.error("❌ Could not find API Token. Check .streamlit/secrets.toml")
    st.stop()

# ============================================================================
# STAGE PROBABILITY MAPPING
# ============================================================================
STAGE_PROBABILITIES = {
    'appointmentscheduled': 0.05,
    'qualifiedtobuy': 0.10,
    'presentationscheduled': 0.25,
    'decisionmakerboughtin': 0.50,
    'contractsent': 0.85,
    'closedwon': 1.0,
    'closedlost': 0.0
}

STAGE_NAMES = {
    'appointmentscheduled': 'Appointment Scheduled',
    'qualifiedtobuy': 'Qualified',
    'presentationscheduled': 'Presentation',
    'decisionmakerboughtin': 'Decision Maker',
    'contractsent': 'Contract Sent',
    'closedwon': 'Closed Won',
    'closedlost': 'Closed Lost'
}

FUNNEL_ORDER = [
    'Appointment Scheduled',
    'Qualified',
    'Presentation',
    'Decision Maker',
    'Contract Sent',
    'Closed Won'
]

# ============================================================================
# DATA FETCHING FUNCTION (FIXED FOR STREAMLIT CACHING)
# ============================================================================
@st.cache_data(ttl=600)  # Cache for 10 minutes
def fetch_deals():
    """Fetch all deals and convert to simple dicts to prevent caching errors"""
    try:
        all_deals = []
        after = None
        
        while True:
            deals_page = client.crm.deals.basic_api.get_page(
                limit=100,
                after=after,
                properties=[
                    "dealname", 
                    "amount", 
                    "dealstage", 
                    "closedate", 
                    "pipeline",
                    "last_activity_time_stamp", 
                    "hs_lastmodifieddate", 
                    "notes_last_updated"
                ],
                archived=False
            )
            
            # CRITICAL FIX: Convert HubSpot objects to simple Python dicts
            # This prevents the "AttributeError" when Streamlit tries to cache the data
            for deal in deals_page.results:
                safe_deal = {
                    "id": deal.id,
                    "properties": deal.properties
                }
                all_deals.append(safe_deal)
            
            if not deals_page.paging:
                break
            after = deals_page.paging.next.after
        
        return all_deals
    except ApiException as e:
        st.error(f"API Error: {e}")
        return []

# ============================================================================
# DATA CLEANING & TRANSFORMATION (UPDATED FOR DICTS)
# ============================================================================
def clean_deals_data(raw_deals):
    """Convert raw dicts into clean DataFrame"""
    data = []
    
    for deal in raw_deals:
        # Access as Dictionary now (because of the fix above)
        props = deal["properties"]
        deal_id = deal["id"]
        
        # Prioritize your simulated data field
        last_activity = (
            props.get("last_activity_time_stamp") or 
            props.get("notes_last_updated") or 
            props.get("hs_lastmodifieddate")
        )
        
        data.append({
            "deal_id": deal_id,
            "deal_name": props.get("dealname", "Untitled Deal"),
            "amount": props.get("amount"),
            "stage": props.get("dealstage"),
            "close_date": props.get("closedate"),
            "last_activity": last_activity,
            "pipeline": props.get("pipeline"),
            "company_name": props.get("dealname", "").split('-')[0] if '-' in props.get("dealname", "") else "N/A"
        })
    
    df = pd.DataFrame(data)
    
    # Data Type Conversions
    df['amount'] = pd.to_numeric(df['amount'], errors='coerce').fillna(0)
    df['close_date'] = pd.to_datetime(df['close_date'], errors='coerce')
    df['last_activity'] = pd.to_datetime(df['last_activity'], errors='coerce')
    
    # Add human-readable stage names
    df['stage_name'] = df['stage'].map(STAGE_NAMES).fillna('Unknown Stage')
    
    # Flag data quality issues
    df['has_missing_data'] = df[['amount', 'close_date']].isnull().any(axis=1)
    
    return df

# ============================================================================
# WEIGHTED REVENUE FORECASTING
# ============================================================================
def calculate_weighted_forecast(df):
    df['stage_probability'] = df['stage'].map(STAGE_PROBABILITIES).fillna(0)
    df['weighted_revenue'] = df['amount'] * df['stage_probability']
    return df

# ============================================================================
# ALGORITHMIC LEAD SCORING
# ============================================================================
def calculate_lead_score(df):
    today = pd.Timestamp.now()
    df['days_since_activity'] = (today - df['last_activity']).dt.days
    
    # Handle missing dates (assume old)
    df['days_since_activity'] = df['days_since_activity'].fillna(365)
    
    # Score logic
    df['recency_score'] = (50 - (df['days_since_activity'] * 0.5)).clip(0, 50)
    
    p90_amount = df['amount'].quantile(0.90)
    if p90_amount > 0:
        df['magnitude_score'] = (df['amount'] / p90_amount * 50).clip(0, 50)
    else:
        df['magnitude_score'] = 0
    
    df['lead_score'] = (df['recency_score'] + df['magnitude_score']).round(0).astype(int)
    
    return df

# ============================================================================
# FUNNEL VISUALIZATION FUNCTION
# ============================================================================
def create_funnel_chart(df):
    funnel_df = df[df['stage_name'].isin(FUNNEL_ORDER)].copy()
    
    funnel_data = funnel_df.groupby('stage_name').agg({
        'deal_id': 'count',
        'amount': 'sum'
    }).reset_index()
    
    funnel_data.columns = ['Stage', 'Deal Count', 'Total Value']
    
    funnel_data['Stage'] = pd.Categorical(
        funnel_data['Stage'], 
        categories=FUNNEL_ORDER, 
        ordered=True
    )
    funnel_data = funnel_data.sort_values('Stage').reset_index(drop=True)
    
    fig = go.Figure()
    
    fig.add_trace(go.Funnel(
        name='Deal Count',
        y=funnel_data['Stage'],
        x=funnel_data['Deal Count'],
        textposition="inside",
        textinfo="value+percent initial",
        opacity=0.65,
        marker={
            "color": ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b"],
            "line": {"width": 2, "color": "white"}
        },
        connector={"line": {"color": "royalblue", "dash": "dot", "width": 3}}
    ))
    
    fig.update_layout(
        title="Sales Funnel - Deal Progression & Drop-off Rates",
        height=500,
        showlegend=False
    )
    
    return fig, funnel_data

# ============================================================================
# MAIN APPLICATION
# ============================================================================

# Fetch and process data
with st.spinner("🔄 Fetching deals from HubSpot..."):
    raw_deals = fetch_deals()
    
    if not raw_deals:
        st.warning("⚠️ No deals found in your HubSpot account.")
        st.info("💡 Add some test deals in HubSpot and refresh this page.")
        st.stop()

# Clean and enrich data
df = clean_deals_data(raw_deals)
df = calculate_weighted_forecast(df)
df = calculate_lead_score(df)

# Filter out closed deals for active pipeline view
active_df = df[~df['stage'].isin(['closedwon', 'closedlost'])].copy()

# ============================================================================
# EXECUTIVE DASHBOARD - KPI METRICS (TOP ROW)
# ============================================================================
st.header("📊 Executive Dashboard")

col1, col2, col3, col4 = st.columns(4)

with col1:
    total_pipeline = active_df['amount'].sum()
    st.metric(
        "Total Pipeline Value", 
        f"${total_pipeline:,.0f}",
        help="Sum of all open opportunities"
    )

with col2:
    weighted_forecast = active_df['weighted_revenue'].sum()
    confidence_pct = (weighted_forecast / total_pipeline * 100) if total_pipeline > 0 else 0
    st.metric(
        "Weighted Forecast (Risk-Adjusted)", 
        f"${weighted_forecast:,.0f}",
        delta=f"{confidence_pct:.0f}% of pipeline",
        help="Expected revenue accounting for stage-specific win probabilities"
    )

with col3:
    avg_score = active_df['lead_score'].mean()
    st.metric(
        "Average Lead Score", 
        f"{avg_score:.0f}/100",
        help="Average engagement score across all active deals"
    )

with col4:
    deal_count = len(active_df)
    avg_deal_size = total_pipeline / deal_count if deal_count > 0 else 0
    st.metric(
        "Average Deal Size", 
        f"${avg_deal_size:,.0f}",
        help=f"Based on {deal_count} active deals"
    )

st.divider()

# ============================================================================
# FUNNEL VISUALIZATION
# ============================================================================
st.header("📉 Sales Funnel Analysis")

funnel_fig, funnel_data = create_funnel_chart(df)
st.plotly_chart(funnel_fig, use_container_width=True)

# Funnel metrics
col1, col2 = st.columns(2)

with col1:
    st.subheader("Stage Breakdown")
    st.dataframe(
        funnel_data,
        column_config={
            "Stage": "Pipeline Stage",
            "Deal Count": st.column_config.NumberColumn(format="%d deals"),
            "Total Value": st.column_config.NumberColumn(format="$%d")
        },
        hide_index=True,
        use_container_width=True
    )

with col2:
    st.subheader("Conversion Insights")
    
    if len(funnel_data) >= 2:
        # Calculate drop-off from first to last stage
        first_stage_count = funnel_data.iloc[0]['Deal Count']
        last_stage_count = funnel_data.iloc[-1]['Deal Count']
        
        if first_stage_count > 0:
            overall_conversion = (last_stage_count / first_stage_count) * 100
            st.metric(
                "Overall Conversion Rate",
                f"{overall_conversion:.1f}%",
                help=f"From {funnel_data.iloc[0]['Stage']} to {funnel_data.iloc[-1]['Stage']}"
            )
        
        # Biggest drop-off stage
        funnel_data['drop_off'] = funnel_data['Deal Count'].diff().abs()
        max_drop = funnel_data.loc[funnel_data['drop_off'].idxmax()]
        
        if pd.notna(max_drop['drop_off']):
            st.metric(
                "Largest Drop-Off Stage",
                max_drop['Stage'],
                delta=f"-{int(max_drop['drop_off'])} deals",
                delta_color="inverse"
            )
    else:
        st.info("Add more deals across different stages to see conversion insights")

st.divider()

# ============================================================================
# AT-RISK OPPORTUNITIES TABLE
# ============================================================================
st.header("⚠️ At-Risk Opportunities")
st.caption("**High-value deals with low engagement scores** - These stalled deals need immediate attention")

# Define "at-risk" as top 25% by value but low lead score
high_value_threshold = active_df['amount'].quantile(0.75)
low_score_threshold = 40

at_risk = active_df[
    (active_df['amount'] > high_value_threshold) & 
    (active_df['lead_score'] < low_score_threshold)
].sort_values('amount', ascending=False)

if len(at_risk) > 0:
    # Add urgency indicator
    at_risk['urgency'] = at_risk['days_since_activity'].apply(
        lambda x: '🔴 Critical' if x > 30 else '🟡 Warning' if x > 14 else '🟢 Recent'
    )
    
    st.dataframe(
        at_risk[['urgency', 'deal_name', 'company_name', 'amount', 'stage_name', 'lead_score', 'days_since_activity']],
        column_config={
            "urgency": st.column_config.TextColumn("Priority"),
            "deal_name": st.column_config.TextColumn("Deal Name", width="medium"),
            "company_name": st.column_config.TextColumn("Company"),
            "amount": st.column_config.NumberColumn(
                "Deal Value",
                format="$%d"
            ),
            "stage_name": st.column_config.TextColumn("Current Stage"),
            "lead_score": st.column_config.ProgressColumn(
                "Lead Score",
                min_value=0,
                max_value=100,
                format="%d"
            ),
            "days_since_activity": st.column_config.NumberColumn(
                "Days Stalled",
                format="%d days"
            )
        },
        hide_index=True,
        use_container_width=True
    )
    
    # At-risk summary
    total_at_risk_value = at_risk['amount'].sum()
    st.error(f"💰 **${total_at_risk_value:,.0f}** in revenue at risk across {len(at_risk)} deals")
    
    st.info("**Action Required:** Sales reps should prioritize these high-value opportunities with immediate follow-up calls or emails.")
    
else:
    st.success("✅ No at-risk deals detected! All high-value opportunities are being actively worked.")

st.divider()

# ============================================================================
# TOP PRIORITY DEALS (HIGH SCORE + HIGH VALUE)
# ============================================================================
st.header("🎯 Top Priority Deals")
st.caption("High-value opportunities with strong engagement - **Close these first!**")

# Top deals: High value AND high score
top_deals = active_df[
    (active_df['amount'] > active_df['amount'].quantile(0.75)) &
    (active_df['lead_score'] >= 60)
].sort_values('lead_score', ascending=False).head(10)

if len(top_deals) > 0:
    st.dataframe(
        top_deals[['deal_name', 'company_name', 'amount', 'weighted_revenue', 'stage_name', 'lead_score', 'close_date']],
        column_config={
            "deal_name": "Deal Name",
            "company_name": "Company",
            "amount": st.column_config.NumberColumn("Deal Value", format="$%d"),
            "weighted_revenue": st.column_config.NumberColumn("Expected Value", format="$%d"),
            "stage_name": "Stage",
            "lead_score": st.column_config.ProgressColumn(
                "Lead Score",
                min_value=0,
                max_value=100
            ),
            "close_date": st.column_config.DateColumn("Expected Close")
        },
        hide_index=True,
        use_container_width=True
    )
    
    total_priority_value = top_deals['weighted_revenue'].sum()
    st.success(f"✨ **${total_priority_value:,.0f}** in high-probability revenue from your hottest deals")
else:
    st.info("No deals currently meet the criteria for top priority (high value + high engagement)")

st.divider()

# ============================================================================
# PIPELINE BREAKDOWN BY STAGE
# ============================================================================
st.header("📈 Detailed Pipeline Breakdown")

stage_summary = active_df.groupby('stage_name').agg({
    'amount': 'sum',
    'weighted_revenue': 'sum',
    'deal_id': 'count',
    'lead_score': 'mean'
}).reset_index()

stage_summary.columns = ['Stage', 'Total Value', 'Weighted Value', 'Deal Count', 'Avg Score']
stage_summary['Avg Score'] = stage_summary['Avg Score'].round(0).astype(int)

col1, col2 = st.columns([3, 1])

with col1:
    st.dataframe(
        stage_summary,
        column_config={
            "Stage": "Pipeline Stage",
            "Total Value": st.column_config.NumberColumn("Total Value", format="$%d"),
            "Weighted Value": st.column_config.NumberColumn("Expected Value", format="$%d"),
            "Deal Count": st.column_config.NumberColumn("# of Deals", format="%d"),
            "Avg Score": st.column_config.NumberColumn("Avg Lead Score", format="%d/100")
        },
        hide_index=True,
        use_container_width=True
    )

with col2:
    st.metric("Active Stages", len(stage_summary))
    
    # Most valuable stage
    if len(stage_summary) > 0:
        top_stage = stage_summary.loc[stage_summary['Total Value'].idxmax(), 'Stage']
        top_stage_value = stage_summary['Total Value'].max()
        st.metric("Highest Value Stage", top_stage, delta=f"${top_stage_value:,.0f}")

st.divider()

# ============================================================================
# FULL DEAL TABLE (with advanced filters)
# ============================================================================
st.header("🔍 All Active Deals Explorer")

# Filter controls
col1, col2, col3 = st.columns(3)

with col1:
    min_amount = st.number_input("Min Deal Value ($)", value=0, step=1000, format="%d")

with col2:
    selected_stages = st.multiselect(
        "Filter by Stage",
        options=sorted(active_df['stage_name'].unique()),
        default=sorted(active_df['stage_name'].unique())
    )

with col3:
    min_score = st.slider("Min Lead Score", 0, 100, 0)

# Apply filters
filtered_df = active_df[
    (active_df['amount'] >= min_amount) &
    (active_df['stage_name'].isin(selected_stages)) &
    (active_df['lead_score'] >= min_score)
].sort_values('lead_score', ascending=False)

st.dataframe(
    filtered_df[['deal_name', 'company_name', 'amount', 'weighted_revenue', 'stage_name', 'lead_score', 'days_since_activity', 'close_date']],
    column_config={
        "deal_name": "Deal Name",
        "company_name": "Company",
        "amount": st.column_config.NumberColumn("Value", format="$%d"),
        "weighted_revenue": st.column_config.NumberColumn("Expected", format="$%d"),
        "stage_name": "Stage",
        "lead_score": st.column_config.ProgressColumn("Score", min_value=0, max_value=100),
        "days_since_activity": st.column_config.NumberColumn("Days Since Activity", format="%d"),
        "close_date": st.column_config.DateColumn("Expected Close")
    },
    hide_index=True,
    use_container_width=True
)

st.caption(f"📊 Showing {len(filtered_df)} of {len(active_df)} active deals")

# ============================================================================
# DATA QUALITY REPORT
# ============================================================================
with st.expander("🔧 Data Quality & System Health"):
    missing_data_count = df['has_missing_data'].sum()
    
    col1, col2, col3, col4 = st.columns(4)
    
    with col1:
        st.metric("Total Deals", len(df))
    
    with col2:
        st.metric("Deals with Missing Data", missing_data_count)
    
    with col3:
        missing_pct = (missing_data_count / len(df) * 100) if len(df) > 0 else 0
        st.metric("Data Completeness", f"{100-missing_pct:.1f}%")
    
    with col4:
        avg_deal_age = active_df['days_since_activity'].mean()
        st.metric("Avg Days Since Activity", f"{avg_deal_age:.0f}")
    
    if missing_data_count > 0:
        st.warning(f"⚠️ {missing_data_count} deals are missing amount or close date - consider updating these in HubSpot")

# ============================================================================
# FOOTER
# ============================================================================
st.divider()
st.caption("🚀 Velocity CRM Pro v1.0 | Powered by HubSpot API | Data refreshes every 10 minutes | Built with Streamlit + Python")