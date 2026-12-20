
import { useEffect, useState } from "react";
import "./Dashboard.css";

const DEFAULT_DATA = {
  total: 2000,
  expenses: [
    { id: 1, name: "Lunch", amount: 450 },
    { id: 2, name: "Dinner", amount: 500 },
    { id: 3, name: "Snacks", amount: 350 },
  ],
  selectedMood: "",
};

const FOOD_ITEMS = [
  {
    id: 1,
    name: "Paneer Tikka",
    description: "Delicious spicy grilled paneer.",
    price: 149,
    mood: "Spicy",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700",
  },
  {
    id: 2,
    name: "Mini Veg Thali",
    description: "A satisfying everyday Indian meal.",
    price: 119,
    mood: "Comfort Food",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700",
  },
  {
    id: 3,
    name: "Healthy Salad Bowl",
    description: "Fresh, colourful and nutritious.",
    price: 129,
    mood: "Healthy",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
  },
  {
    id: 4,
    name: "Chocolate Dessert",
    description: "A sweet treat for your cravings.",
    price: 99,
    mood: "Sweet",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
  },
  {
    id: 5,
    name: "Veg Pulao",
    description: "A comforting rice combination.",
    price: 139,
    mood: "Comfort Food",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
  },
  {
    id: 6,
    name: "Paneer Wrap",
    description: "A tasty and filling paneer wrap.",
    price: 99,
    mood: "Spicy",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=700",
  },
];

const MOODS = [
  { name: "Spicy", emoji: "🌶️" },
  { name: "Comfort Food", emoji: "🍛" },
  { name: "Healthy", emoji: "🥗" },
  { name: "Sweet", emoji: "🍰" },
];

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

function loadDashboardData() {
  try {
    const saved = localStorage.getItem("smartbiteDashboard");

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
    console.error("Dashboard data loading error:", error);
    return DEFAULT_DATA;
  }
}

function Dashboard() {
  const [initialData] = useState(loadDashboardData);

  const [total, setTotal] = useState(initialData.total);
  const [budgetInput, setBudgetInput] = useState(
    String(initialData.total)
  );

  const [expenses, setExpenses] = useState(initialData.expenses);

  const [selectedMood, setSelectedMood] = useState(
    initialData.selectedMood || ""
  );

  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [message, setMessage] = useState("");

  // SAVE DASHBOARD DATA
  useEffect(() => {
    try {
      const existingData = loadDashboardData();

      localStorage.setItem(
        "smartbiteDashboard",
        JSON.stringify({
          ...existingData,
          total,
          expenses,
          selectedMood,
        })
      );
    } catch (error) {
      console.error("Could not save dashboard data:", error);
    }
  }, [total, expenses, selectedMood]);

  // CALCULATE BUDGET
  const spent = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const remaining = total - spent;

  const percentage = total > 0 ? (spent / total) * 100 : 0;

  const progress = Math.min(Math.max(percentage, 0), 100);

  // RECOMMENDATIONS
  // Show all foods unless a mood filter is selected.
  // Do not hide food just because the remaining budget is low.
  const filteredFoods = FOOD_ITEMS.filter((food) => {
    return !selectedMood || food.mood === selectedMood;
  });

  // UPDATE WEEKLY BUDGET
  const updateBudget = (event) => {
    event.preventDefault();

    const value = Number(budgetInput);

    if (!Number.isFinite(value) || value <= 0) {
      setMessage("Please enter a valid weekly budget.");
      return;
    }

    setTotal(value);
    setMessage("Your weekly budget has been updated!");
  };

  // ADD EXPENSE
  const addExpense = (event) => {
    event.preventDefault();

    const amount = Number(expenseAmount);

    if (
      !expenseName.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      setMessage("Please enter a valid expense name and amount.");
      return;
    }

    setExpenses((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: expenseName.trim(),
        amount,
      },
    ]);

    setExpenseName("");
    setExpenseAmount("");
    setMessage("Expense added successfully!");
  };

  // DELETE EXPENSE
  const removeExpense = (id) => {
    setExpenses((previous) =>
      previous.filter((expense) => expense.id !== id)
    );

    setMessage("Expense removed successfully.");
  };

  // FILTER BY MOOD
  const selectMood = (mood) => {
    setSelectedMood((previous) =>
      previous === mood ? "" : mood
    );
  };

  return (
    <main className="dashboard">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <span className="tagline">
            YOUR SMART FOOD COMPANION
          </span>

          <h1>
            Eat what you love.
            <br />
            <span>Spend what you plan.</span>
          </h1>

          <p>
            Discover delicious meals, manage your food budget
            and make smarter food decisions every day.
          </p>

          <button
            className="primary-btn"
            type="button"
            onClick={() =>
              document
                .getElementById("food-discovery")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Food <span>→</span>
          </button>

          <div className="hero-features">
            <span>✨ AI-powered suggestions</span>
            <span>💰 Smart budgeting</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Fresh and delicious food bowl"
          />

          <div className="hero-image-badge">
            <span>🥗</span>
            Eat better, spend smarter!
          </div>
        </div>
      </section>

      {/* WEEKLY FOOD BUDGET */}
      <section className="budget-section">
        <div className="section-heading">
          <div>
            <span className="small-label">
              YOUR MONEY, YOUR CONTROL
            </span>

            <h2>Weekly Food Budget</h2>

            <p>
              Keep track of your food spending this week.
            </p>
          </div>

          <span className="week-badge">
            📅 This Week
          </span>
        </div>

        <div className="budget-card">

          {/* TOTAL BUDGET */}
          <div className="budget-top">
            <div>
              <p>Total Weekly Budget</p>
              <h2>{money(total)}</h2>
            </div>

            <div className="budget-icon">💰</div>
          </div>

          {/* UPDATE BUDGET */}
          <form
            className="budget-form"
            onSubmit={updateBudget}
          >
            <input
              type="number"
              min="1"
              placeholder="Enter weekly budget"
              value={budgetInput}
              onChange={(event) =>
                setBudgetInput(event.target.value)
              }
            />

            <button type="submit">
              Update Budget
            </button>
          </form>

          {/* BUDGET SUMMARY */}
          <div className="budget-summary">
            <div className="budget-stat">
              <span>💸 Total Spent</span>
              <strong>{money(spent)}</strong>
            </div>

            <div className="budget-stat">
              <span>💚 Remaining</span>

              <strong
                className={
                  remaining < 0 ? "negative" : "positive"
                }
              >
                {money(remaining)}
              </strong>
            </div>

            <div className="budget-stat">
              <span>📊 Budget Used</span>
              <strong>{Math.round(percentage)}%</strong>
            </div>
          </div>

          {/* PROGRESS BAR */}
          <div className="progress-info">
            <span>Your spending progress</span>
            <span>{Math.round(percentage)}%</span>
          </div>

          <div className="progress-bar">
            <div
              className={`progress-fill ${
                percentage >= 100 ? "over-budget" : ""
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* AVAILABLE BALANCE */}
          <div className="remaining-box">
            <div>
              <p>Available Balance</p>
              <h2>{money(remaining)}</h2>
            </div>

            <span>
              {remaining < 0
                ? "⚠️ Budget exceeded!"
                : percentage >= 80
                ? "⚠️ Nearing your budget limit"
                : "🎯 Keep spending smart!"}
            </span>
          </div>

          {/* ADD FOOD EXPENSE */}
          <div className="expense-section">
            <div className="expense-section-heading">
              <div>
                <span className="small-label">
                  TRACK YOUR SPENDING
                </span>

                <h3>➕ Add Food Expense</h3>
              </div>
            </div>

            <form
              className="expense-form"
              onSubmit={addExpense}
            >
              <input
                type="text"
                placeholder="Food name (e.g. Lunch)"
                value={expenseName}
                onChange={(event) =>
                  setExpenseName(event.target.value)
                }
              />

              <input
                type="number"
                min="1"
                placeholder="Amount in ₹"
                value={expenseAmount}
                onChange={(event) =>
                  setExpenseAmount(event.target.value)
                }
              />

              <button type="submit">
                Add Expense +
              </button>
            </form>
          </div>

          {/* EXPENSE HISTORY */}
          <div className="expense-history">
            <div className="history-heading">
              <h3>Expense History</h3>
              <span>{expenses.length} transactions</span>
            </div>

            {expenses.length === 0 ? (
              <div className="empty-expenses">
                <span>🧾</span>
                <p>No expenses added yet.</p>
                <small>
                  Your transactions will appear here.
                </small>
              </div>
            ) : (
              <div className="expense-list">
                {expenses.map((expense) => (
                  <div
                    className="expense-item"
                    key={expense.id}
                  >
                    <div className="expense-name">
                      <span className="expense-icon">
                        🍽️
                      </span>

                      <div>
                        <strong>{expense.name}</strong>
                        <small>Food expense</small>
                      </div>
                    </div>

                    <div className="expense-actions">
                      <strong>
                        {money(expense.amount)}
                      </strong>

                      <button
                        type="button"
                        className="delete-expense"
                        aria-label={`Delete ${expense.name}`}
                        onClick={() =>
                          removeExpense(expense.id)
                        }
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {message && (
          <p className="dashboard-message" role="status">
            {message}
          </p>
        )}
      </section>

      {/* MOOD DISCOVERY */}
      <section
        className="discover-section"
        id="food-discovery"
      >
        <span className="small-label">
          MADE FOR YOUR CRAVINGS
        </span>

        <h2>What are you craving today?</h2>

        <p className="section-description">
          Choose your mood and discover meals you might love.
        </p>

        <div className="mood-list">
          {MOODS.map((mood) => (
            <button
              type="button"
              key={mood.name}
              className={`mood-card ${
                selectedMood === mood.name ? "selected" : ""
              }`}
              onClick={() => selectMood(mood.name)}
            >
              <span>{mood.emoji}</span>

              <strong>{mood.name}</strong>

              {selectedMood === mood.name && (
                <small>Selected ✓</small>
              )}
            </button>
          ))}
        </div>

        {selectedMood && (
          <p className="mood-message">
            ✨ Showing {selectedMood.toLowerCase()} food for you!

            <button
              type="button"
              onClick={() => setSelectedMood("")}
            >
              Clear filter
            </button>
          </p>
        )}
      </section>

      {/* SMARTBITE RECOMMENDATIONS */}
      <section className="recommendation-section">
        <div className="section-heading">
          <div>
            <span className="small-label">
              HANDPICKED FOR YOU
            </span>

            <h2>SmartBite Recommendations</h2>

            <p>
              Explore meals and see which ones fit your remaining budget.
            </p>
          </div>

          <span className="ai-badge">
            ✨ Smart Suggestions
          </span>
        </div>

        <div className="food-grid">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => {
              const fitsBudget = food.price <= remaining;

              return (
                <article
                  className="food-card"
                  key={food.id}
                >
                  <div className="food-image">
                    <img
                      src={food.image}
                      alt={food.name}
                      loading="lazy"
                    />

                    <span className="food-mood">
                      {food.mood}
                    </span>
                  </div>

                  <div className="food-details">
                    <h3>{food.name}</h3>

                    <p>{food.description}</p>

                    <div className="food-bottom">
                      <div>
                        <strong>{money(food.price)}</strong>

                        <small
                          style={{
                            display: "block",
                            marginTop: "5px",
                            color: fitsBudget
                              ? "#15945b"
                              : "#dc3545",
                            fontSize: "10px",
                            fontWeight: "700",
                          }}
                        >
                          {fitsBudget
                            ? "✓ Within your budget"
                            : "⚠ Above remaining budget"}
                        </small>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          window.alert(
                            `${food.name} selected successfully!`
                          )
                        }
                      >
                        Choose →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="no-food">
              <span>🍽️</span>

              <h3>No matching meals found</h3>

              <p>
                Try clearing your mood filter to see all
                available recommendations.
              </p>

              <button
                type="button"
                onClick={() => setSelectedMood("")}
              >
                Show All Food
              </button>
            </div>
          )}
        </div>

        <p className="demo-note">
          Note: These are illustrative demo recommendations and
          prices, not live Swiggy listings.
        </p>
      </section>

    </main>
  );
}

export default Dashboard;
