import pandas as pd
import random
from datetime import datetime, timedelta

# 1. SETUP: 5000 Rows for "Real World" Simulation
NUM_RECORDS = 5000
OUTPUT_FILE = "velocity_mock_data_v2.csv" # New filename to avoid confusion

# UPDATED: Using the exact Human-Readable Labels that HubSpot expects
STAGES = [
    'Appointment Scheduled', 
    'Qualified To Buy', 
    'Presentation Scheduled', 
    'Decision Maker Bought-In', 
    'Contract Sent', 
    'Closed Won', 
    'Closed Lost'
]

# Companies to simulate market diversity
COMPANIES = [
    "Acme Corp", "Globex", "Soylent Corp", "Initech", "Umbrella Corp", 
    "Stark Ind", "Wayne Ent", "Cyberdyne", "Massive Dynamic", "Hooli",
    "Aperture Science", "Black Mesa", "Tyrell Corp", "Oceanic Airlines",
    "Dharma Initiative", "Gekko & Co", "Duke & Duke", "Strickland Propane",
    "Vandelay Ind", "Krusty Krab", "Los Pollos Hermanos", "Nakatomi Plaza",
    "Prestige Worldwide", "Monsters Inc", "Wonka Ind", "Oscorp", "Daily Planet"
]

def generate_data():
    data = []
    print(f"🚀 Generating {NUM_RECORDS} rows of realistic sales data (Version 2)...")

    for i in range(NUM_RECORDS):
        # 1. Randomize Deal Name
        company = random.choice(COMPANIES)
        deal_name = f"{company} - Project {random.randint(100, 999)}"
        
        # 2. Weighted Stage Distribution
        stage = random.choices(STAGES, weights=[25, 20, 15, 15, 10, 8, 7])[0]
        
        # 3. Realistic Amount Distribution
        rand_val = random.random()
        if rand_val > 0.95:
            amount = random.randint(150000, 500000) # Whales
        elif rand_val > 0.80:
            amount = random.randint(40000, 100000)  # Mid-Market
        else:
            amount = random.randint(2000, 25000)    # SMB
            
        # 4. Temporal Logic (Dates)
        is_closed = stage in ['Closed Won', 'Closed Lost']
        
        # Last Activity: 0-90 days ago
        days_ago_activity = random.randint(0, 90)
        last_activity = datetime.now() - timedelta(days=days_ago_activity)
        
        # Close Date Logic
        if is_closed:
            close_date = last_activity - timedelta(days=random.randint(0, 5))
        else:
            days_until_close = random.randint(10, 180)
            close_date = datetime.now() + timedelta(days=days_until_close)

        data.append({
            "dealname": deal_name,
            "amount": amount,
            "dealstage": stage, # Now sends "Appointment Scheduled"
            "closedate": close_date.strftime("%Y-%m-%d"),
            "pipeline": "Sales Pipeline", # Now sends "Sales Pipeline"
            "notes_last_updated": last_activity.strftime("%Y-%m-%d")
        })

    # Save to CSV
    df = pd.DataFrame(data)
    df.to_csv(OUTPUT_FILE, index=False)
    print(f"✅ Success! Created {OUTPUT_FILE} with {len(df)} rows.")

if __name__ == "__main__":
    generate_data()