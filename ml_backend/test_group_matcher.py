
from services.group_matcher import match_group_budget

budgets = [150, 120, 100]

result = match_group_budget(
    budgets=budgets,
    food_price=300
)

print("\nSMARTBITE GROUP BUDGET MATCHER")
print("------------------------------")

for key, value in result.items():
    print(f"{key}: {value}")
