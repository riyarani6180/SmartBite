
import { useState, useEffect } from "react";
import "./BudgetPlanner.css";

function BudgetPlanner() {
  // Read the SAME storage key used by Dashboard
  const [savedData] = useState(() => {
    try {
      const saved = localStorage.getItem("smartbiteDashboard");
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error("Could not load saved budget:", error);
      return null;
    }
  });

  // Shared weekly budget
  const [weeklyBudget, setWeeklyBudget] = useState(
    savedData?.total ?? 2000
  );

  const [budgetInput, setBudgetInput] = useState(
    String(savedData?.total ?? 2000)
  );

  // Shared expenses
  const [expenses, setExpenses] = useState(
    savedData?.expenses ?? [
      { id: 1, name: "Lunch", day: "Monday", amount: 250 },
      { id: 2, name: "Dinner", day: "Tuesday", amount: 180 },
      { id: 3, name: "Snacks", day: "Wednesday", amount: 300 },
    ]
  );

  const [day, setDay] = useState("Thursday");
  const [amount, setAmount] = useState("");

  // Automatically save shared data
  useEffect(() => {
    const dashboardData = {
      ...savedData,
      total: weeklyBudget,
      expenses,
    };

    localStorage.setItem(
      "smartbiteDashboard",
      JSON.stringify(dashboardData)
    );
  }, [weeklyBudget, expenses]);

  // Calculate spending
  const totalSpent = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const remaining = weeklyBudget - totalSpent;

  const dailyAverage = totalSpent / 7;

  const percentage =
    weeklyBudget > 0
      ? Math.min((totalSpent / weeklyBudget) * 100, 100)
      : 0;

  // Update weekly budget
  const updateBudget = (e) => {
    e.preventDefault();

    const newBudget = Number(budgetInput);

    if (!Number.isFinite(newBudget) || newBudget <= 0) {
      alert("Enter a valid weekly budget!");
      return;
    }

    setWeeklyBudget(newBudget);
  };

  // Add expense
  const addExpense = (e) => {
    e.preventDefault();

    const expenseAmount = Number(amount);

    if (!Number.isFinite(expenseAmount) || expenseAmount <= 0) {
      alert("Enter a valid expense amount!");
      return;
    }

    setExpenses((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: `${day} expense`,
        day,
        amount: expenseAmount,
      },
    ]);

    setAmount("");
  };

  // Remove expense
  const removeExpense = (id) => {
    setExpenses((previous) =>
      previous.filter((expense) => expense.id !== id)
    );
  };

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  // Calculate daily spending
  const dailySpending = days.map((currentDay) => ({
    day: currentDay,
    spent: expenses
      .filter((expense) => expense.day === currentDay)
      .reduce((sum, expense) => sum + expense.amount, 0),
  }));

  // Expenses added from Dashboard may not have a weekday
  const unassignedExpenses = expenses.filter(
    (expense) => !expense.day
  );

  const unassignedTotal = unassignedExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <main className="planner-page">

      <section className="planner-hero">
        <span>SMARTBITE MONEY MANAGER</span>
        <h1>Plan Smart. Eat Better. 💰</h1>
        <p>
          Take control of your food spending and make
          every rupee count.
        </p>
      </section>

      <section className="planner-container">

        {/* WEEKLY BUDGET */}
        <div className="planner-budget-card">
          <div>
            <span>YOUR WEEKLY BUDGET</span>
            <h2>₹{weeklyBudget.toLocaleString("en-IN")}</h2>
          </div>

          <div className="planner-wallet">💰</div>

          <form onSubmit={updateBudget}>
            <input
              type="number"
              min="1"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              placeholder="Set weekly budget"
            />
            <button type="submit">Update</button>
          </form>
        </div>

        {/* SUMMARY CARDS */}
        <div className="planner-summary">

          <div className="summary-card">
            <span>💸 Total Spent</span>
            <h2>₹{totalSpent.toLocaleString("en-IN")}</h2>
          </div>

          <div className="summary-card">
            <span>💚 Remaining</span>
            <h2>₹{remaining.toLocaleString("en-IN")}</h2>
          </div>

          <div className="summary-card">
            <span>📊 Daily Average</span>
            <h2>₹{Math.round(dailyAverage).toLocaleString("en-IN")}</h2>
          </div>

        </div>

        {/* PROGRESS */}
        <div className="planner-section">
          <h2>Weekly Spending Progress</h2>

          <div className="planner-progress-info">
            <span>₹{totalSpent.toLocaleString("en-IN")} spent</span>
            <span>{Math.round(percentage)}% used</span>
          </div>

          <div className="planner-progress">
            <div style={{ width: `${percentage}%` }}></div>
          </div>

          <p className="planner-warning">
            {remaining < 0
              ? "⚠️ You have exceeded your weekly budget!"
              : percentage >= 80
              ? "⚠️ Careful! You are close to your budget limit."
              : "✨ Great! You are managing your food budget well."}
          </p>
        </div>

        {/* ADD DAILY EXPENSE */}
        <div className="planner-section">
          <h2>➕ Add Daily Expense</h2>

          <form className="planner-expense-form" onSubmit={addExpense}>
            <select
              value={day}
              onChange={(e) => setDay(e.target.value)}
            >
              {days.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              placeholder="Expense amount ₹"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <button type="submit">Add Expense</button>
          </form>
        </div>

        {/* DAILY BREAKDOWN */}
        <div className="planner-section">
          <h2>📅 Daily Spending Breakdown</h2>

          <div className="daily-list">
            {dailySpending.map((item) => (
              <div className="daily-item" key={item.day}>
                <span>{item.day}</span>

                <div className="daily-bar">
                  <div
                    style={{
                      width: `${
                        weeklyBudget > 0
                          ? Math.min(
                              (item.spent / weeklyBudget) * 100,
                              100
                            )
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>

                <strong>
                  ₹{item.spent.toLocaleString("en-IN")}
                </strong>
              </div>
            ))}

            {unassignedTotal > 0 && (
              <div className="daily-item">
                <span>Other</span>
                <div className="daily-bar">
                  <div
                    style={{
                      width: `${
                        weeklyBudget > 0
                          ? Math.min(
                              (unassignedTotal / weeklyBudget) * 100,
                              100
                            )
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>
                <strong>
                  ₹{unassignedTotal.toLocaleString("en-IN")}
                </strong>
              </div>
            )}
          </div>
        </div>

        {/* EXPENSE HISTORY */}
        <div className="planner-section">
          <h2>Expense History</h2>

          {expenses.length === 0 ? (
            <p>No expenses recorded yet.</p>
          ) : (
            expenses.map((expense) => (
              <div className="planner-history-item" key={expense.id}>
                <span>
                  🍽️ {expense.name || expense.day || "Food expense"}
                  {expense.day ? ` (${expense.day})` : ""}
                </span>

                <div>
                  <strong>
                    ₹{expense.amount.toLocaleString("en-IN")}
                  </strong>

                  <button
                    type="button"
                    onClick={() => removeExpense(expense.id)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </section>
    </main>
  );
}

export default BudgetPlanner;
