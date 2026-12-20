
def calculate_truecost(
    food_price,
    packaging_fee=0,
    platform_fee=0,
    delivery_fee=0,
    tax=0,
    discount=0
):

    # Calculate total additional charges
    additional_charges = (
        packaging_fee
        + platform_fee
        + delivery_fee
        + tax
    )

    # Calculate amount before discount
    subtotal = food_price + additional_charges

    # Calculate final payable amount
    final_price = max(0, subtotal - discount)

    # Calculate extra amount paid over menu price
    extra_cost = final_price - food_price

    return {
        "food_price": round(food_price, 2),
        "packaging_fee": round(packaging_fee, 2),
        "platform_fee": round(platform_fee, 2),
        "delivery_fee": round(delivery_fee, 2),
        "tax": round(tax, 2),
        "discount": round(discount, 2),
        "additional_charges": round(additional_charges, 2),
        "subtotal": round(subtotal, 2),
        "final_payable_amount": round(final_price, 2),
        "extra_cost": round(extra_cost, 2)
    }
