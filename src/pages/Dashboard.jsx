
import { useState, useEffect } from "react";
import "./Dashboard.css";

function Dashboard() {
  // Load saved data from localStorage
  const [savedData] = useState(() => {
    try {
      const saved = localStorage.getItem("smartbiteDashboard");
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error("Could not load saved dashboard data:", error);
      return null;
    }
  });

  const [selectedMood, setSelectedMood] = useState(
    savedData?.selectedMood || ""
  );

  const [total, setTotal] = useState(
    savedData?.total ?? 2000
  );

  const [budgetInput, setBudgetInput] = useState(
    String(savedData?.total ?? 2000)
  );

  const [expenses, setExpenses] = useState(
    savedData?.expenses ?? [
      { id: 1, name: "Lunch", amount: 450 },
      { id: 2, name: "Dinner", amount: 500 },
      { id: 3, name: "Snacks", amount: 350 },
    ]
  );

  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  // Automatically save dashboard data
  useEffect(() => {
    const dashboardData = {
      total,
      expenses,
      selectedMood,
    };

    localStorage.setItem(
      "smartbiteDashboard",
      JSON.stringify(dashboardData)
    );
  }, [total, expenses, selectedMood]);

  // Calculate spending
  const spent = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const remaining = total - spent;

  const percentage =
    total > 0
      ? Math.min((spent / total) * 100, 100)
      : 0;

  // Update weekly budget
  const updateBudget = (e) => {
    e.preventDefault();

    const newBudget = Number(budgetInput);

    if (!Number.isFinite(newBudget) || newBudget <= 0) {
      alert("Please enter a valid budget!");
      return;
    }

    setTotal(newBudget);
  };

  // Add expense
  const addExpense = (e) => {
    e.preventDefault();

    const amount = Number(expenseAmount);

    if (
      !expenseName.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      alert("Enter a valid expense name and amount!");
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
  };

  // Remove expense
  const removeExpense = (id) => {
    setExpenses((previous) =>
      previous.filter((expense) => expense.id !== id)
    );
  };

  const moods = [
    { name: "Spicy", emoji: "🌶️" },
    { name: "Comfort Food", emoji: "🍛" },
    { name: "Healthy", emoji: "🥗" },
    { name: "Sweet", emoji: "🍰" },
  ];

  const foods = [
    {
      name: "Paneer Tikka",
      description: "Spicy grilled paneer",
      price: 149,
      mood: "Spicy",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600",
    },
    {
      name: "Mini Veg Thali",
      description: "A delicious everyday meal",
      price: 119,
      mood: "Comfort Food",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    },
    {
      name: "Healthy Salad Bowl",
      description: "Fresh and nutritious",
      price: 129,
      mood: "Healthy",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    },
    {
      name: "Chocolate Dessert",
      description: "A sweet little treat",
      price: 99,
      mood: "Sweet",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
    },
    {
      name: "Veg Pulao",
      description: "Comforting rice combo",
      price: 139,
      mood: "Comfort Food",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
    },
    {
      name: "Paneer Wrap",
      description: "Spicy and filling",
      price: 99,
      mood: "Spicy",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    },
  ];

  // Recommend meals based on mood and budget
  const filteredFoods = foods.filter((food) => {
    const matchesMood =
      selectedMood === "" || food.mood === selectedMood;

    const fitsBudget = food.price <= remaining;

    return matchesMood && fitsBudget;
  });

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
            and enjoy smarter food decisions with AI.
          </p>

          <button
            className="primary-btn"
            onClick={() =>
              document.getElementById("food-discovery")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Food →
          </button>

          <div className="hero-features">
            <span>✨ AI Recommendations</span>
            <span>💰 Smart Budgeting</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious food bowl"
          />
        </div>
      </section>

      {/* BUDGET SECTION */}
      <section className="budget-section">
        <div className="section-heading">
          <div>
            <span className="small-label">
              YOUR MONEY, YOUR CONTROL
            </span>
            <h2>Weekly Food Budget</h2>
          </div>

          <span className="week-badge">This Week</span>
        </div>

        <div className="budget-card">

          <div className="budget-top">
            <div>
              <p>Total Weekly Budget</p>
              <h2>₹{total.toLocaleString("en-IN")}</h2>
            </div>

            <div className="budget-icon">💰</div>
          </div>

          <form onSubmit={updateBudget} className="budget-form">
            <input
              type="number"
              min="1"
              placeholder="Enter weekly budget"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
            />

            <button type="submit">Update Budget</button>
          </form>

          <div className="progress-info">
            <span>₹{spent.toLocaleString("en-IN")} spent</span>
            <span>{Math.round(percentage)}% used</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>

          <div className="remaining-box">
            <div>
              <p>Remaining Balance</p>
              <h2>₹{remaining.toLocaleString("en-IN")}</h2>
            </div>

            <span>
              {remaining < 0
                ? "⚠️ Budget exceeded!"
                : percentage >= 80
                ? "⚠️ You're nearing your limit!"
                : "Keep spending smart! 🎯"}
            </span>
          </div>

          {/* ADD EXPENSE */}
          <div className="expense-section">
            <h3>➕ Add Food Expense</h3>

            <form onSubmit={addExpense} className="expense-form">
              <input
                type="text"
                placeholder="Food name (e.g. Lunch)"
                value={expenseName}
                onChange={(e) => setExpenseName(e.target.value)}
              />

              <input
                type="number"
                min="1"
                placeholder="Amount ₹"
                value={expenseAmount}
                onChange={(e) => setExpenseAmount(e.target.value)}
              />

              <button type="submit">Add Expense</button>
            </form>
          </div>

          {/* EXPENSE HISTORY */}
          <div className="expense-history">
            <h3>Expense History</h3>

            {expenses.length === 0 ? (
              <p>No expenses added yet.</p>
            ) : (
              expenses.map((expense) => (
                <div className="expense-item" key={expense.id}>
                  <span>{expense.name}</span>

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
        </div>
      </section>

      {/* FOOD MOOD SECTION */}
      <section className="discover-section" id="food-discovery">
        <span className="small-label">
          MADE FOR YOUR CRAVINGS
        </span>

        <h2>What are you craving today?</h2>

        <p className="section-description">
          Tell us your mood. We'll find something delicious
          within your budget.
        </p>

        <div className="mood-list">
          {moods.map((mood) => (
            <button
              key={mood.name}
              className={`mood-card ${
                selectedMood === mood.name ? "selected" : ""
              }`}
              onClick={() =>
                setSelectedMood(
                  selectedMood === mood.name ? "" : mood.name
                )
              }
            >
              <span>{mood.emoji}</span>
              <strong>{mood.name}</strong>
            </button>
          ))}
        </div>

        {selectedMood && (
          <p className="mood-message">
            ✨ Finding {selectedMood.toLowerCase()} food for you!
          </p>
        )}
      </section>

      {/* FOOD RECOMMENDATIONS */}
      <section className="recommendation-section">
        <div className="section-heading">
          <div>
            <span className="small-label">
              HANDPICKED FOR YOU
            </span>
            <h2>SmartBite Recommendations</h2>
          </div>

          <span className="ai-badge">✨ AI Powered</span>
        </div>

        <div className="food-grid">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <div className="food-card" key={food.name}>
                <img src={food.image} alt={food.name} />

                <div className="food-details">
                  <span className="food-mood">{food.mood}</span>
                  <h3>{food.name}</h3>
                  <p>{food.description}</p>

                  <div className="food-bottom">
                    <strong>₹{food.price}</strong>

                    <button
                      onClick={() =>
                        alert(`${food.name} selected successfully!`)
                      }
                    >
                      Choose
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>
              No matching meals found within your remaining budget.
              Try increasing your budget or reducing your spending.
            </p>
          )}
        </div>

        <p className="demo-note">
          Demo recommendations and illustrative prices,
          not live Swiggy listings.
        </p>
      </section>
    </main>
  );
}

export default Dashboard;

