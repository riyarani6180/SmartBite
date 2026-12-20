
def match_group_budget(budgets, food_price):
    """
    Checks whether a food order is affordable
    for all members of a group.
    """

    if not budgets:
        raise ValueError("At least one member budget is required")

    if any(budget <= 0 for budget in budgets):
        raise ValueError("All budgets must be greater than zero")

    if food_price <= 0:
        raise ValueError("Food price must be greater than zero")

    total_budget = sum(budgets)
    member_count = len(budgets)

    equal_share = food_price / member_count

    affordable = all(
        equal_share <= budget for budget in budgets
    )

    remaining_after_order = total_budget - food_price

    return {
        "number_of_members": member_count,
        "individual_budgets": budgets,
        "total_group_budget": round(total_budget, 2),
        "food_price": round(food_price, 2),
        "equal_contribution_per_person": round(equal_share, 2),
        "affordable_for_everyone": affordable,
        "remaining_group_budget": round(remaining_after_order, 2)
    }
