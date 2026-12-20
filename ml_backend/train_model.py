
import pandas as pd
import joblib
import os

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


# 1. Load food dataset
DATA_PATH = "data/food_dataset.csv"

df = pd.read_csv(DATA_PATH)

# 2. Combine important food information
df["features"] = (
    df["name"].fillna("") + " " +
    df["category"].fillna("") + " " +
    df["cuisine"].fillna("") + " " +
    df["ingredients"].fillna("") + " " +
    df["diet_type"].fillna("") + " " +
    df["description"].fillna("")
)

# 3. Convert text into numerical features
vectorizer = TfidfVectorizer(stop_words="english")

feature_matrix = vectorizer.fit_transform(df["features"])

# 4. Calculate similarity between food items
similarity_matrix = cosine_similarity(feature_matrix)

# 5. Create models directory
os.makedirs("models", exist_ok=True)

# 6. Save trained model components
joblib.dump(vectorizer, "models/tfidf_vectorizer.pkl")
joblib.dump(feature_matrix, "models/food_features.pkl")
joblib.dump(similarity_matrix, "models/food_similarity.pkl")
joblib.dump(df, "models/food_data.pkl")

print("===================================")
print("SmartBite ML Model Trained!")
print("===================================")
print("Total food items:", len(df))
print("Feature matrix shape:", feature_matrix.shape)
print("Model files saved successfully!")
