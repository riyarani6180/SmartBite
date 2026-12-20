
import { useEffect, useMemo, useState } from "react";
import "./BudgetPlanner.css";

const STORAGE_KEY = "smartbiteDashboard";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const DEFAULT_DATA = {
  total: 2000,
  expenses: [
    { id: 1, name: "Lunch", day: "Monday", amount: 250 },
    { id: 2, name: "Dinner", day: "Tuesday", amount: 180 },
    { id: 3, name: "Snacks", day: "Wednesday", amount: 300 },
  ],
};

const formatMoney = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

function loadBudgetData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return DEFAULT_DATA;

    const parsed = JSON.parse(saved);

    return {
      ...DEFAULT_DATA,
      ...parsed,
      total: Number(parsed.total ?? DEFAULT_DATA.total),
      expenses: Array.isArray(parsed.expenses)
        ? parsed.expenses
        : DEFAULT_DATA.expenses,
    };
  } catch (error) {
    console.error("Unable to load budget data:", error);
    return DEFAULT_DATA;
  }
}

function BudgetPlanner() {
  const [initialData] = useState(loadBudgetData);

  const [weeklyBudget, setWeeklyBudget] = useState(
    initialData.total
  );

  const [budgetInput, setBudgetInput] = useState(
    String(initialData.total)
  );

  const [expenses, setExpenses] = useState(initialData.expenses);

  const [day, setDay] = useState("Monday");
  const [expenseName, setExpenseName] = useState("");
  const [amount, setAmount] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  // Save the shared budget and expenses.
  useEffect(() => {
    try {
      const currentData = loadBudgetData();

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...currentData,
          total: weeklyBudget,
          expenses,
        })
      );
    } catch (error) {
      console.error("Unable to save budget data:", error);
    }
  }, [weeklyBudget, expenses]);

  // Calculate spending statistics.
  const totalSpent = useMemo(
    () =>
      expenses.reduce(
        (sum, expense) => sum + Number(expense.amount || 0),
        0
      ),
    [expenses]
  );

  const remaining = weeklyBudget - totalSpent;

  const percentage =
    weeklyBudget > 0
      ? (totalSpent / weeklyBudget) * 100
      : 0;

  const progress = Math.min(percentage, 100);

  const dailyAverage = totalSpent / 7;

  const dailySpending = DAYS.map((currentDay) => {
    const spent = expenses
      .filter((expense) => expense.day === currentDay)
      .reduce(
        (sum, expense) => sum + Number(expense.amount || 0),
        0
      );

    return {
      day: currentDay,
      spent,
    };
  });

  const unassignedExpenses = expenses.filter(
    (expense) => !DAYS.includes(expense.day)
  );

  const unassignedTotal = unassignedExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  // Update budget.
  const updateBudget = (event) => {
    event.preventDefault();

    const newBudget = Number(budgetInput);

    if (!Number.isFinite(newBudget) || newBudget <= 0) {
      setMessageType("error");
      setMessage("Please enter a valid weekly budget.");
      return;
    }

    setWeeklyBudget(newBudget);

    setMessageType("success");
    setMessage("Your weekly budget has been updated!");
  };

  // Add daily expense.
  const addExpense = (event) => {
    event.preventDefault();

    const expenseAmount = Number(amount);

    if (!expenseName.trim()) {
      setMessageType("error");
      setMessage("Please enter an expense name.");
      return;
    }

    if (!Number.isFinite(expenseAmount) || expenseAmount <= 0) {
      setMessageType("error");
      setMessage("Please enter a valid expense amount.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      name: expenseName.trim(),
      day,
      amount: expenseAmount,
    };

    setExpenses((previous) => [...previous, newExpense]);

    setExpenseName("");
    setAmount("");

    setMessageType("success");
    setMessage("Expense added successfully!");
  };

  // Delete expense.
  const removeExpense = (id) => {
    setExpenses((previous) =>
      previous.filter((expense) => expense.id !== id)
    );

    setMessageType("success");
    setMessage("Expense removed successfully!");
  };

  return (
    <main className="planner-page">

      {/* PAGE HEADER */}
      <section className="planner-hero">
        <div className="planner-hero-content">
          <span className="planner-eyebrow">
            SMARTBITE MONEY MANAGER
          </span>

          <h1>
            Plan Smart.
            <br />
            <span>Eat Better.</span> 💰
          </h1>

          <p>
            Take control of your food spending, track every
            rupee and build smarter eating habits.
          </p>

          <div className="planner-hero-points">
            <span>✓ Track daily expenses</span>
            <span>✓ Stay within budget</span>
          </div>
        </div>

        <div className="planner-hero-visual">
          <div className="planner-hero-emoji">💰</div>
          <div className="planner-floating-card">
            <span>Smart spending</span>
            <strong>Starts here ✨</strong>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="planner-container">

        {/* WEEKLY BUDGET */}
        <section className="planner-budget-card">
          <div className="planner-budget-header">
            <div>
              <span className="planner-label">
                YOUR WEEKLY BUDGET
              </span>

              <h2>{formatMoney(weeklyBudget)}</h2>

              <p>Set a comfortable food spending limit.</p>
            </div>

            <div className="planner-wallet-icon">💳</div>
          </div>

          <form
            className="planner-budget-form"
            onSubmit={updateBudget}
          >
            <div className="planner-input-group">
              <label htmlFor="weekly-budget">
                Set or update your budget
              </label>

              <input
                id="weekly-budget"
                type="number"
                min="1"
                value={budgetInput}
                placeholder="Enter weekly budget"
                onChange={(event) =>
                  setBudgetInput(event.target.value)
                }
              />
            </div>

            <button type="submit">
              Update Budget →
            </button>
          </form>
        </section>

        {/* SUMMARY CARDS */}
        <section className="planner-stats-grid">

          <article className="planner-stat-card spent-card">
            <div className="planner-stat-top">
              <span>Total Spent</span>
              <span className="planner-stat-icon">💸</span>
            </div>

            <h3>{formatMoney(totalSpent)}</h3>
            <p>Your total food expenses</p>
          </article>

          <article className="planner-stat-card remaining-card">
            <div className="planner-stat-top">
              <span>Remaining Balance</span>
              <span className="planner-stat-icon">💚</span>
            </div>

            <h3>{formatMoney(remaining)}</h3>
            <p>Money available this week</p>
          </article>

          <article className="planner-stat-card average-card">
            <div className="planner-stat-top">
              <span>Daily Average</span>
              <span className="planner-stat-icon">📊</span>
            </div>

            <h3>{formatMoney(dailyAverage)}</h3>
            <p>Average spending per day</p>
          </article>

        </section>

        {/* WEEKLY PROGRESS */}
        <section className="planner-panel planner-progress-panel">

          <div className="planner-panel-heading">
            <div>
              <span className="planner-label">
                BUDGET MONITOR
              </span>

              <h2>Weekly Spending Progress</h2>

              <p>
                See how much of your food budget you have used.
              </p>
            </div>

            <div className="planner-percentage">
              {Math.round(percentage)}%
            </div>
          </div>

          <div className="planner-progress-info">
            <span>{formatMoney(totalSpent)} spent</span>
            <span>{formatMoney(weeklyBudget)} budget</span>
          </div>

          <div className="planner-progress-track">
            <div
              className={`planner-progress-fill ${
                percentage >= 100 ? "budget-exceeded" : ""
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div
            className={`planner-budget-message ${
              remaining < 0
                ? "danger"
                : percentage >= 80
                ? "warning"
                : "good"
            }`}
          >
            <span>
              {remaining < 0
                ? "⚠️"
                : percentage >= 80
                ? "⚡"
                : "🎯"}
            </span>

            <p>
              {remaining < 0
                ? "You have exceeded your weekly budget. Try to reduce your upcoming expenses."
                : percentage >= 80
                ? "You are getting close to your budget limit. Spend carefully!"
                : "Great job! You are managing your food budget well."}
            </p>
          </div>
        </section>

        {/* ADD EXPENSE */}
        <section className="planner-panel planner-add-panel">

          <div className="planner-panel-heading">
            <div>
              <span className="planner-label">
                EXPENSE MANAGEMENT
              </span>

              <h2>➕ Add Daily Expense</h2>

              <p>
                Record your food spending to keep your budget updated.
              </p>
            </div>
          </div>

          <form
            className="planner-expense-form"
            onSubmit={addExpense}
          >
            <div className="planner-input-group">
              <label htmlFor="expense-name">
                Expense name
              </label>

              <input
                id="expense-name"
                type="text"
                placeholder="Example: Lunch, Coffee, Snacks"
                value={expenseName}
                onChange={(event) =>
                  setExpenseName(event.target.value)
                }
              />
            </div>

            <div className="planner-input-group">
              <label htmlFor="expense-day">
                Select day
              </label>

              <select
                id="expense-day"
                value={day}
                onChange={(event) =>
                  setDay(event.target.value)
                }
              >
                {DAYS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="planner-input-group">
              <label htmlFor="expense-amount">
                Amount (₹)
              </label>

              <input
                id="expense-amount"
                type="number"
                min="1"
                placeholder="Enter amount"
                value={amount}
                onChange={(event) =>
                  setAmount(event.target.value)
                }
              />
            </div>

            <button type="submit">
              + Add Expense
            </button>
          </form>

          {message && (
            <div
              className={`planner-alert ${messageType}`}
              role="status"
            >
              {message}
            </div>
          )}
        </section>

        {/* DAILY SPENDING */}
        <section className="planner-panel">

          <div className="planner-panel-heading">
            <div>
              <span className="planner-label">
                SPENDING ANALYSIS
              </span>

              <h2>📅 Daily Spending Breakdown</h2>

              <p>
                Understand where your money goes throughout the week.
              </p>
            </div>

            <span className="planner-count-badge">
              7 Days
            </span>
          </div>

          <div className="planner-daily-list">
            {dailySpending.map((item) => {
              const dailyPercentage =
                weeklyBudget > 0
                  ? Math.min(
                      (item.spent / weeklyBudget) * 100,
                      100
                    )
                  : 0;

              return (
                <div className="planner-daily-item" key={item.day}>
                  <div className="planner-day-name">
                    <span>📆</span>
                    <strong>{item.day}</strong>
                  </div>

                  <div className="planner-daily-track">
                    <div
                      className="planner-daily-fill"
                      style={{
                        width: `${dailyPercentage}%`,
                      }}
                    />
                  </div>

                  <strong className="planner-daily-amount">
                    {formatMoney(item.spent)}
                  </strong>
                </div>
              );
            })}

            {unassignedTotal > 0 && (
              <div className="planner-daily-item">
                <div className="planner-day-name">
                  <span>🧾</span>
                  <strong>Other expenses</strong>
                </div>

                <div className="planner-daily-track">
                  <div
                    className="planner-daily-fill"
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
                  />
                </div>

                <strong className="planner-daily-amount">
                  {formatMoney(unassignedTotal)}
                </strong>
              </div>
            )}
          </div>
        </section>

        {/* EXPENSE HISTORY */}
        <section className="planner-panel planner-history-panel">

          <div className="planner-panel-heading">
            <div>
              <span className="planner-label">
                YOUR TRANSACTIONS
              </span>

              <h2>Expense History</h2>

              <p>
                Review and manage all your recorded food expenses.
              </p>
            </div>

            <span className="planner-count-badge">
              {expenses.length} Expenses
            </span>
          </div>

          {expenses.length === 0 ? (
            <div className="planner-empty">
              <span>🧾</span>
              <h3>No expenses yet</h3>
              <p>
                Add your first food expense to start tracking.
              </p>
            </div>
          ) : (
            <div className="planner-history-list">

              {expenses.map((expense) => (
                <div
                  className="planner-history-item"
                  key={expense.id}
                >
                  <div className="planner-history-left">
                    <div className="planner-history-icon">
                      🍽️
                    </div>

                    <div>
                      <strong>
                        {expense.name || "Food expense"}
                      </strong>

                      <span>
                        {expense.day || "Day not specified"}
                      </span>
                    </div>
                  </div>

                  <div className="planner-history-right">
                    <strong>
                      {formatMoney(expense.amount)}
                    </strong>

                    <button
                      type="button"
                      className="planner-delete-btn"
                      aria-label={`Delete ${expense.name || "expense"}`}
                      onClick={() => removeExpense(expense.id)}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}

            </div>
          )}
        </section>

        {/* FOOTER TIP */}
        <div className="planner-tip">
          <span>💡</span>

          <div>
            <strong>SmartBite Tip</strong>
            <p>
              Plan your meals before spending. Small savings every
              day can make a big difference to your weekly budget!
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}

export default BudgetPlanner;
