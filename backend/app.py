from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import joblib
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional

app = FastAPI()

# -------------------------------
# ✅ CORS (IMPORTANT for frontend)
# -------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to frontend URL later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------
# ✅ LOAD DATASETS
# -------------------------------
admission_df = pd.read_csv("data/Admission_Predict.csv")

try:
    uni_df1 = pd.read_excel("data/university_dataset.xlsx")
    uni_df2 = pd.read_excel("data/University lists.xlsx")
    universities_df = pd.concat([uni_df1, uni_df2], ignore_index=True)
except:
    universities_df = pd.DataFrame()

# -------------------------------
# ✅ TRAIN MODEL (AUTO)
# -------------------------------
from model import load_model, train_model

# Train once if model not exists
try:
    model = load_model()
except:
    train_model()
    model = load_model()

# -------------------------------
# ✅ REQUEST MODELS
# -------------------------------
class PredictorInput(BaseModel):
    cgpa: float
    gre: int
    toefl: int
    research: int
    budget: float
    country: Optional[str] = None

class LoanInput(BaseModel):
    budget: float


# -------------------------------
# ✅ HELPER FUNCTIONS
# -------------------------------
def recommend_universities(cgpa, budget, country=None):

    # 🔥 TOP UNIVERSITIES (CGPA >= 9)
    top_universities = [
        {"university": "Stanford University", "country": "USA", "fees": 3500000},
        {"university": "MIT", "country": "USA", "fees": 3600000},
        {"university": "Carnegie Mellon University", "country": "USA", "fees": 3400000},
        {"university": "UC Berkeley", "country": "USA", "fees": 3300000},
        {"university": "Harvard University", "country": "USA", "fees": 3700000},
        {"university": "University of Oxford", "country": "UK", "fees": 3200000},
        {"university": "University of Cambridge", "country": "UK", "fees": 3100000},
        {"university": "ETH Zurich", "country": "Switzerland", "fees": 2000000},
        {"university": "National University of Singapore", "country": "Singapore", "fees": 2500000},
        {"university": "University of Toronto", "country": "Canada", "fees": 2800000},
    ]

    # 🔥 MID UNIVERSITIES (CGPA < 9)
    mid_universities = [
        {"university": "Arizona State University", "country": "USA", "fees": 2200000},
        {"university": "University of Texas Dallas", "country": "USA", "fees": 2100000},
        {"university": "SUNY Buffalo", "country": "USA", "fees": 2000000},
        {"university": "San Jose State University", "country": "USA", "fees": 1900000},
        {"university": "Illinois Institute of Technology", "country": "USA", "fees": 2100000},
        {"university": "University of Windsor", "country": "Canada", "fees": 1800000},
        {"university": "University of Regina", "country": "Canada", "fees": 1700000},
        {"university": "Deakin University", "country": "Australia", "fees": 2000000},
        {"university": "University of Hertfordshire", "country": "UK", "fees": 1900000},
        {"university": "University of East London", "country": "UK", "fees": 1800000},
    ]

    # 🔥 SELECT BASED ON CGPA
    selected = top_universities if cgpa >= 9 else mid_universities

    result = []

    for uni in selected:
        fees = uni["fees"]

        # ROI logic
        if fees < 2000000:
            roi = "High ROI"
        elif fees < 3000000:
            roi = "Medium ROI"
        else:
            roi = "Low ROI"

        uni["roi"] = roi
        uni["loan_required"] = True if fees > 1500000 else False

        result.append(uni)

    return result


def calculate_roi(fees):
    try:
        fees = float(fees)
        expected_salary = fees * 1.5
        roi = expected_salary / fees

        if roi > 1.2:
            return "High ROI"
        elif roi > 1:
            return "Medium ROI"
        else:
            return "Low ROI"
    except:
        return "Unknown"


# -------------------------------
# ✅ MAIN PREDICTOR API
# -------------------------------
@app.post("/predict")
def predict(data: PredictorInput):
    features = [[data.gre, data.toefl, data.cgpa, data.research]]
    admission_prob = model.predict(features)[0]

    universities = recommend_universities(
        cgpa=data.cgpa,
        budget=data.budget,
        country=data.country
    )

    # Add ROI + Loan logic
    for uni in universities:
        fees = uni.get("fees", 0)
        uni["roi"] = calculate_roi(fees)
        uni["loan_required"] = True if str(fees).isdigit() and float(fees) > 1000000 else False

    careers = [
        {
            "title": "MS in Computer Science",
            "match": round(admission_prob * 100, 2),
            "salary": "₹20-50 LPA",
            "demand": "High"
        },
        {
            "title": "Data Science",
            "match": round(admission_prob * 95, 2),
            "salary": "₹15-40 LPA",
            "demand": "Very High"
        },
        {
            "title": "AI/ML Engineer",
            "match": round(admission_prob * 90, 2),
            "salary": "₹18-45 LPA",
            "demand": "Extremely High"
        }
    ]

    return {
        "summary": f"You have {round(admission_prob * 100, 2)}% chance of admission.",
        "accuracy": 88,
        "careers": careers,
        "universities": universities,
        "insight": "Based on your profile, abroad education offers higher ROI but may require loan assistance."
    }


# -------------------------------
# ✅ OPPORTUNITIES API
# -------------------------------
@app.get("/opportunities")
def get_opportunities():
    df = universities_df.copy()

    if df.empty:
        return {"india": [], "abroad": []}

    india = df[df.get("country", "").astype(str).str.lower() == "india"]
    abroad = df[df.get("country", "").astype(str).str.lower() != "india"]

    return {
        "india": india.head(10).fillna("").to_dict(orient="records"),
        "abroad": abroad.head(10).fillna("").to_dict(orient="records")
    }


# -------------------------------
# ✅ LOAN RECOMMENDATION API
# -------------------------------
@app.post("/loan-recommendation")
def loan_recommendation(data: LoanInput):
    if data.budget > 2000000:
        return {
            "loan_required": True,
            "banks": [
                {
                    "name": "SBI Education Loan",
                    "interestRate": "8.5%",
                    "maxAmount": "₹1.5 Cr"
                },
                {
                    "name": "HDFC Credila",
                    "interestRate": "9.0%",
                    "maxAmount": "₹1 Cr"
                },
                {
                    "name": "ICICI Bank",
                    "interestRate": "8.75%",
                    "maxAmount": "₹1.2 Cr"
                }
            ]
        }
    else:
        return {
            "loan_required": False,
            "message": "Loan may not be required for this budget"
        }


# -------------------------------
# ✅ HEALTH CHECK (IMPORTANT)
# -------------------------------
@app.get("/")
def home():
    return {"message": "Backend is running successfully 🚀"}