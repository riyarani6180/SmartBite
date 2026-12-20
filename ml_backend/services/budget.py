
def analyze_budget(weekly_budget, amount_spent, days_remaining):

    # Calculate remaining budget
    remaining_budget = weekly_budget - amount_spent

    # Calculate spending percentage
    if weekly_budget > 0:
        spending_percentage = (
            amount_spent / weekly_budget
        ) * 100
    else:
        spending_percentage = 0

    # Calculate recommended daily spending limit
    if days_remaining > 0:
        daily_allowance = max(
            0,
            remaining_budget / days_remaining
        )
    else:
        daily_allowance = 0

    # Determine budget status
    if remaining_budget < 0:
        status = "OVER_BUDGET"
        message = "You have exceeded your weekly food budget."

    elif remaining_budget == 0:
        status = "BUDGET_EXHAUSTED"
        message = "Your weekly food budget has been fully used."

    elif spending_percentage >= 80:
        status = "WARNING"
        message = "You have used most of your weekly budget."

    else:
        status = "ON_TRACK"
        message = "Your food spending is within your budget."

    return {
        "weekly_budget": round(weekly_budget, 2),
        "amount_spent": round(amount_spent, 2),
        "remaining_budget": round(remaining_budget, 2),
        "spending_percentage": round(spending_percentage, 2),
        "days_remaining": days_remaining,
        "daily_allowance": round(daily_allowance, 2),
        "status": status,
        "message": message
    }
