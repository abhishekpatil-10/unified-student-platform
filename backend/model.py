import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import joblib

def train_model():
    df = pd.read_csv("data/Admission_Predict.csv")

    # Clean columns (important)
    df.columns = df.columns.str.strip()

    X = df[["GRE Score", "TOEFL Score", "CGPA", "Research"]]
    y = df["Chance of Admit"]

    # 🔥 Random Forest Model
    model = RandomForestRegressor(
        n_estimators=100,
        max_depth=10,
        random_state=42
    )

    model.fit(X, y)

    joblib.dump(model, "model.pkl")


def load_model():
    return joblib.load("model.pkl")