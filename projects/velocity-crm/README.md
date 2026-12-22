# Velocity CRM Pro – Intelligent Sales Pipeline & Analytics System

## Introduction
In the modern digital economy, Customer Relationship Management (CRM) platforms like HubSpot serve as the essential "System of Record" for sales organizations. However, while these platforms excel at data storage and activity logging, decision-makers often face a "Data Rich, Insight Poor" paradox. Critical strategic insights remain buried under raw deal logs, and standard native reporting often lacks the flexibility to model complex, business-specific logic such as custom risk assessments or algorithmic prioritization.
Velocity CRM Pro is a specialized System of Intelligence designed to sit atop the HubSpot ecosystem. Built using Python and Streamlit, this application bridges the gap between operational data storage and advanced strategic analysis. Rather than reinventing the wheel by building a new database, this project leverages the HubSpot API to ingest live sales data, which is then processed through a custom Python-based logic engine.
Unlike standard dashboarding tools, Velocity CRM Pro utilizes Pandas for complex data transformation, enabling features that go beyond simple aggregation. The system introduces Weighted Revenue Forecasting (accounting for deal-stage probabilities) and Algorithmic Lead Scoring (a simulation of AI-driven prioritization based on deal velocity and magnitude). This project demonstrates a full-stack data engineering approach: extracting raw data via API, transforming it with advanced business logic, and visualizing actionable insights for real-time decision-making.

## Statement of the Problem

Despite the availability of enterprise tools, sales teams often struggle with operational inefficiencies that directly impact revenue. The specific problems addressed by this project include:

i.	Revenue Leakage via Poor Visibility: Without a visual pipeline, opportunities frequently stall in the "qualification" or "negotiation" stages unnoticed. Managing deals via static lists makes it difficult to identify bottlenecks in the sales funnel.

ii.	Inaccurate Forecasting: Traditional forecasting often relies on "gut feeling" or raw totals. This fails to account for the risk associated with different deal stages, leading to unrealistic revenue projections.

iii.	Lack of Lead Prioritization: In high-volume environments, sales agents waste time chasing low-quality leads. Without a scoring system to rank opportunities based on value and probability, resource allocation remains inefficient.

iv.	Data Fragmentation: Critical business insights are often lost because data analysis is decoupled from data entry. Managers must manually export data to Excel to generate insights, resulting in a lag between action and analysis.


## Project Objectives

i.	To Integrate Real-Time Data Pipelines: Establish a robust, authenticated connection with the HubSpot API for automated data ingestion, handling both pagination and caching to ensure real-time performance.

ii.	To Engineer a "Headless" Intelligence Layer: Develop a Python-based logic engine using Pandas that cleans, structures, and enriches raw CRM data with advanced calculated metrics unavailable in standard reporting.

iii.	To Deploy Algorithmic Lead Scoring: Implement a custom scoring algorithm that numerically ranks opportunities (0-100) based on a weighted matrix of deal recency and monetary magnitude.

iv.	To Implement Risk-Adjusted Forecasting: Construct a weighted revenue model that calculates expected financial outcomes by applying specific probability percentages to each stage of the sales pipeline.

v.	To Visualize Actionable Sales Intelligence: Deploy an interactive Streamlit executive dashboard using Plotly to visualize funnel drop-off rates and instantly identify high-value, at-risk opportunities.

## Technical Scope

•	Language: Python

•	Framework: Streamlit (for Rapid Application Development)

•	Data Processing: Pandas (for aggregation and window functions)

•	Visualization: Plotly Express & Graph Objects

•	Python wrapper: hubspot-api-client

## Phase 1: Connection & Data Ingestion 

Overview: This phase establishes the foundational data pipeline for Velocity CRM Pro. The primary objective is to transition from a static environment to a dynamic System of Intelligence by connecting our Python logic engine directly to the HubSpot System of Record.
Technical Objectives In this phase, we are building the "ETL" (Extract, Transform, Load) layer of the application:

•	Extract: Authenticate securely with HubSpot using a Private App Token and retrieve raw Deal data via the API.

•	Transform: Parse complex nested JSON responses into a flat, structured Pandas DataFrame and map internal IDs to human-readable stages.

•	Performance: Implement server-side caching mechanisms to minimize API latency and prevent rate-limiting during high-frequency usage.

The Outcome By the end of this phase, the application will possess a live, self-updating dataset residing in the VPS memory, ready for the advanced scoring and forecasting logic in Phase 2.

### Environment Setup

Get your HubSpot Private App Access Token (Settings > Integrations > Legacy Apps).

•	Log in to your HubSpot portal.

•	Click the Settings icon (⚙️) in the main navigation bar (top right).
  

 
•	In the left sidebar menu, look for Integrations and click Legacy Apps.

•	Click "Create a private app" (Orange button).

•	Name it: Velocity

•	Click the "Scopes" tab (Top of the form).

•	Search & Check these two boxes:
  - Search deals $\to$ Check crm.objects.deals.read
  - Search schemas $\to$ Check crm.schemas.deals.read

•	Click "Create app" (Top right).



### Install libraries: pip install streamlit pandas Plotly hubspot-api-client

•	Update the server, run
```
sudo apt update
```

•	Make the project folder and cd into it, run
```
mkdir velocity_crm
cd velocity_crm
```

•	We don't want to break the server's main Python. We will create a "sandbox" just for this project. Run;
```
python3 -m venv venv
```

•	Activate the sandbox. Run;
```
source venv/bin/activate
```

•	Now we install our libraries. Run;
```
pip install streamlit pandas plotly hubspot-api-client
```

•	Create the hidden folder. Run;
```
mkdir .streamlit
```

•	Open the text editor with the below command and input the hubspot API key in it.

vi .streamlit/secrets.toml
```
HUBSPOT_TOKEN = <KEY>
```

•	Create an app.py file and paste the below in it;
```
import streamlit as st
from hubspot import HubSpot
from hubspot.crm.deals import ApiException
import pandas as pd

# 1. Page Setup
st.set_page_config(page_title="Velocity CRM Pro", layout="wide")
st.title("Velocity CRM Pro 🚀")

# 2. Secure Connection
try:
    # Get the token from the secrets file we just made
    access_token = st.secrets["HUBSPOT_TOKEN"]
    client = HubSpot(access_token=access_token)
    st.success("✅ Connected to HubSpot safely!")
except Exception as e:
    st.error("❌ Could not find API Token. Check .streamlit/secrets.toml")
    st.stop()

# 3. The Connector Function
@st.cache_data(ttl=600)  # Cache data for 10 mins to save API calls
def fetch_deals():
    try:
        # Fetch deals with specific properties
        deals_page = client.crm.deals.basic_api.get_page(
            limit=100,
            properties=["dealname", "amount", "dealstage", "closedate", "pipeline"],
            archived=False
        )
        return deals_page.results
    except ApiException as e:
        st.error(f"API Error: {e}")
        return []

# 4. Data Logic
if st.button("🔄 Fetch Live Deals"):
    with st.spinner("Connecting to HubSpot..."):
        raw_deals = fetch_deals()
        
        if raw_deals:
            # Convert to DataFrame
            data = []
            for deal in raw_deals:
                props = deal.properties
                data.append({
                    "Deal Name": props.get("dealname"),
                    "Amount": float(props.get("amount") or 0),
                    "Stage": props.get("dealstage"),
                    "Close Date": props.get("closedate")
                })
            
            df = pd.DataFrame(data)
            
            # Show Metrics
            total_value = df["Amount"].sum()
            col1, col2 = st.columns(2)
            col1.metric("Total Deals", len(df))
            col2.metric("Pipeline Value", f"${total_value:,.2f}")
            
            # Show Data
            st.dataframe(df, use_container_width=True)
        else:
            st.warning("No deals found in this account.")
```

•	Run the below commands;
```
streamlit run app.py
```

•	Paste the vps url:8501 in the browser
  
 

## Phase 2: The Intelligent Dashboard (Logic + Visualization)

We are transitioning from simply fetching raw data to engineering a complete System of Intelligence. Raw API responses are often messy; numbers stored as text and dates treated as plain strings. Our first step is Data Cleaning using Pandas. We convert all inconsistent data into proper numeric values and datetime objects, forming a structured and reliable foundation for real analytics instead of static lists or tables. With this transformation, our dashboard becomes more than just a viewer of data, it becomes a smart engine that understands the meaning behind every field.
Now we apply two layers of strategic logic that elevate the system to true intelligence. First, Weighted Forecasting replaces guesswork, assigning probability-based success rates to pipeline stages (e.g., Negotiation = 85%) to compute risk-adjusted revenue. Second, we generate an Algorithmic Lead Score, ranking each deal from 0–100 using Velocity (how recently a deal was progressed) and Magnitude (deal size vs. average). The dashboard then automatically surfaces top-priority opportunities, visualizes the entire sales funnel with Plotly charts, and highlights At-Risk deals that are stalled and require immediate action. Your CRM data now becomes a proactive advisor; analyzing, predicting, and guiding revenue-driving decisions.
Below are what our next code would do;
1.	Connection & Data Ingestion
     -  HubSpot API authentication
     -  Pagination handling
     -  Data caching

2.	Intelligence Layer
    - Data cleaning & transformation
    - Weighted revenue forecasting
    - Algorithmic lead scoring (0-100)

3.	Complete Visualization Suite
    - Executive Dashboard (Top Row) - 4 key metrics with delta indicators
    - Funnel Visualization - Interactive Plotly funnel chart showing drop-off rates
    - At-Risk Opportunities Table - Filtered for high value + low scores with urgency indicators
    - Top Priority Deals - High-value deals with strong engagement
    - Pipeline Breakdown - Detailed stage analysis
    - Full Deal Explorer - Advanced filtering capabilities
    - Data Quality Report - System health monitoring

•	Delete everything you have in your app.py and paste the below code.
```
Copy the code from the app.py file
```

## Phase 3: Large-Scale Data Simulation & Stress Testing

A CRM system is only as good as the data it holds. To validate our forecasting algorithms and stress-test our visualization performance, we need to move beyond manual entry and inject a high-volume synthetic dataset. We will generate 5,000 realistic deal records, complete with varied stages, amounts, and historical timestamps to simulate a mature sales pipeline.

•	Go to your HubSpot dashboard in your browser.

•	In the top menu, click CRM (sometimes labeled "Contacts").
  

 
•	In the dropdown of add contacts click import.

•	Select import from a file
 


•	Select deals
 



•	Choose file to upload
   


•	Correctly map all headers
 



•	Click finish import
 



•	Run the below command on your VPS;
```
streamlit run app.py
```

•	Paste the vps url:8501 in the browser
 


## Conclusion
Velocity CRM Pro effectively bridges the gap between operational data entry and strategic analysis, transforming HubSpot from a simple "System of Record" into a dynamic "System of Intelligence." By implementing a custom Python-based logic layer, the application addresses the critical "Data Rich, Insight Poor" paradox, providing sales leaders with the advanced metrics needed to navigate complex pipelines.
The system drives immediate business impact by replacing subjective forecasting with a Weighted Revenue Model and deploying Algorithmic Lead Scoring to prioritize resources efficiently. Crucially, the "At-Risk" logic engine acts as an automated safety net, instantly identifying high-value "Whale" opportunities that have stalled, preventing significant revenue leakage that standard native reporting often misses.
Technically, the project demonstrates that a "Headless" architecture using Streamlit and Pandas can handle enterprise-scale data with real-time performance. Ultimately, Velocity CRM Pro proves that by decoupling intelligence from data storage, organizations can turn their CRM into a proactive advisor that not only tracks sales but actively helps close them.


