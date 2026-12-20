
from services.recommendation import recommend_food

print("\nTEST 1: Vegetarian food under Rs.150")

results = recommend_food(
    preferences="healthy vegetarian Indian food with rice",
    budget=150,
    diet_type="Vegetarian",
    top_n=5
)

for food in results:
    print(
        food["name"],
        "| Price: Rs.", food["price"],
        "| Similarity:", round(food["similarity"], 3)
    )


print("\nTEST 2: Chicken food under Rs.200")

results = recommend_food(
    preferences="spicy chicken meal",
    budget=200,
    diet_type="Non-Vegetarian",
    top_n=5
)

for food in results:
    print(
        food["name"],
        "| Price: Rs.", food["price"],
        "| Similarity:", round(food["similarity"], 3)
    )
