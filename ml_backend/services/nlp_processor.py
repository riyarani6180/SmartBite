
import re


def process_food_query(query):
    """
    Extract food preferences, budget and diet
    from a user's natural-language query.
    """

    if not query or not query.strip():
        raise ValueError("Please enter a food request")

    text = query.lower().strip()

    # Extract budget
    budget = 500  # Default maximum budget

    budget_patterns = [
        r"(?:under|below|less than|within)\s*₹?\s*(\d+)",
        r"(?:budget|maximum|max)\s*(?:of|is|:)?\s*₹?\s*(\d+)",
        r"₹\s*(\d+)"
    ]

    for pattern in budget_patterns:
        match = re.search(pattern, text)

        if match:
            budget = float(match.group(1))
            break

    # Detect diet type
    diet_type = None

    if any(word in text for word in ["vegetarian", "veg"]):
        diet_type = "vegetarian"

    elif any(word in text for word in ["non-veg", "nonvegetarian", "chicken", "egg"]):
        diet_type = "non-vegetarian"

    # Detect food preferences
    keywords = [
        "vegetarian", "non-vegetarian",
        "spicy", "sweet", "healthy", "rice",
        "biryani", "chicken", "paneer", "crispy",
        "light", "protein", "indian", "south indian",
        "chinese", "fast food", "salad", "cheap"
    ]

    preferences = []

    for keyword in keywords:
        if keyword in text:
            preferences.append(keyword)

    if not preferences:
        preferences = ["popular food"]

    return {
        "original_query": query,
        "preferences": " ".join(preferences),
        "budget": budget,
        "diet_type": diet_type
    }
