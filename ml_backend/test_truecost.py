
from services.truecost import calculate_truecost

result = calculate_truecost(
    food_price=150,
    packaging_fee=10,
    platform_fee=5,
    delivery_fee=25,
    tax=9,
    discount=10
)

print("\nSMARTBITE TRUECOST ANALYSIS")
print("---------------------------")

for key, value in result.items():
    print(f"{key}: {value}")
