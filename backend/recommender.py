import pandas as pd

# Load both datasets
df1 = pd.read_excel("data/university_dataset.xlsx")
df2 = pd.read_excel("data/University lists.xlsx")

# Merge datasets
df = pd.concat([df1, df2], ignore_index=True)

def recommend_universities(cgpa, budget, country_preference=None):
    filtered = df.copy()

    # CGPA filter
    if "min_cgpa" in filtered.columns:
        filtered = filtered[filtered["min_cgpa"] <= cgpa]

    # Budget filter
    if "fees" in filtered.columns:
        filtered = filtered[filtered["fees"] <= budget]

    # Country filter
    if country_preference:
        filtered = filtered[filtered["country"] == country_preference]

    return filtered.head(10).to_dict(orient="records")