
import joblib
import pandas as pd

# Load trained model components
vectorizer = joblib.load("models/tfidf_vectorizer.pkl")
feature_matrix = joblib.load("models/food_features.pkl")
food_similarity = joblib.load("models/food_similarity.pkl")
food_data = joblib.load("models/food_data.pkl")


def recommend_food(
    preferences,
    budget,
    diet_type=None,
    top_n=5
):
    # Convert user preferences into numerical features
    user_vector = vectorizer.transform([preferences])

    # Calculate similarity with all food items
    similarity_scores = (
        user_vector @ feature_matrix.T
    ).toarray()[0]

    # Add similarity scores to food dataset
    results = food_data.copy()
    results["similarity"] = similarity_scores

    # Apply budget filter
    results = results[results["price"] <= budget]

    # Apply dietary preference
    if diet_type:
        results = results[
            results["diet_type"].str.lower()
            == diet_type.lower()
        ]

    # Sort by similarity
    results = results.sort_values(
        by="similarity",
        ascending=False
    )

    # Return top recommendations
    return results.head(top_n)[
        ["food_id", "name", "category",
         "cuisine", "price", "calories",
         "diet_type", "similarity"]
    ].to_dict(orient="records")
