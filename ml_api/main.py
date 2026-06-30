from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import pickle
import pandas as pd

app = FastAPI()

# ================== ENABLE CORS ==================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # change to frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================== LOAD MODEL ==================
with open("grouped_df.pkl", "rb") as f:
    grouped_df = pickle.load(f)

print("✅ Model Loaded Successfully")
print("COLUMNS:", grouped_df.columns)


# ================== INPUT SCHEMA ==================
class SkillInput(BaseModel):
    skills: str


# ================== HEALTH CHECK ==================
@app.get("/")
def home():
    return {"message": "ML Model is running 🚀"}


# ================== PREDICTION ROUTE ==================
@app.post("/predict")
def predict_roles(data: SkillInput):

    if not data.skills:
        return {"recommendations": []}

    # Convert comma-separated string to set
    user_skills = set(
        skill.strip().lower()
        for skill in data.skills.split(",")
        if skill.strip()
    )

    role_scores = []

    for _, row in grouped_df.iterrows():

        required_skills = set()

        # Safely flatten skills
        if isinstance(row["Skills"], list):
            for item in row["Skills"]:
                if isinstance(item, list):
                    for s in item:
                        required_skills.add(str(s).lower())
                else:
                    required_skills.add(str(item).lower())
        else:
            required_skills.add(str(row["Skills"]).lower())

        matched = user_skills & required_skills
        score = len(matched)

        role_scores.append((row["Clean_Title"], score, required_skills))

    # Sort by highest score
    role_scores.sort(key=lambda x: x[1], reverse=True)

    top_3 = role_scores[:3]

    results = []

    for role, score, skills in top_3:
        results.append({
            "role": role,
            "match_score": score,
            "matched_skills": list(user_skills & skills),
            "missing_skills": list(skills - user_skills)[:5]
        })

    return {"recommendations": results}