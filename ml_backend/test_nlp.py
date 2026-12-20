
from services.nlp_processor import process_food_query

query = "I want something spicy and vegetarian under 150"

result = process_food_query(query)

print("\nSMARTBITE NLP FOOD ASSISTANT")
print("----------------------------")

for key, value in result.items():
    print(f"{key}: {value}")
