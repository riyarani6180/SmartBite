
from services.budget import analyze_budget

result = analyze_budget(
    weekly_budget=2000,
    amount_spent=1300,
    days_remaining=3
)

print("\nSMARTBITE WEEKLY BUDGET ANALYSIS")
print("--------------------------------")

for key, value in result.items():
    print(f"{key}: {value}")
