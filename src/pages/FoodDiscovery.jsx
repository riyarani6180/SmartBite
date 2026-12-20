
import { useState } from "react";
import "./FoodDiscovery.css";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const STORAGE_KEY = "smartbiteDashboard";

function getRemainingBudget() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return 2000;

    const data = JSON.parse(saved);
    const total = Number(data.total ?? 2000);

    const spent = Array.isArray(data.expenses)
      ? data.expenses.reduce(
          (sum, expense) => sum + Number(expense.amount || 0),
          0
        )
      : 0;

    return Math.max(0, total - spent);
  } catch (error) {
    console.error("Could not read budget:", error);
    return 2000;
  }
}

const formatMoney = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

function FoodDiscovery() {
  const [preferences, setPreferences] = useState("");
  const [budget, setBudget] = useState(getRemainingBudget);
  const [dietType, setDietType] = useState("Vegetarian");
  const [topN, setTopN] = useState("5");

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const discoverFood = async (event) => {
    event.preventDefault();

    if (!preferences.trim()) {
      setError("Please describe what kind of food you want.");
      return;
    }

    if (!Number.isFinite(Number(budget)) || Number(budget) <= 0) {
      setError("Please enter a valid food budget.");
      return;
    }

    setLoading(true);
    setError("");
    setSearched(true);
    setRecommendations([]);

    try {
      const response = await fetch(`${API_BASE_URL}/recommend`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          preferences: preferences.trim(),
          budget: Number(budget),
          diet_type: dietType === "Any" ? "" : dietType,
          top_n: Number(topN),
        }),
      });

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(
          data.detail || data.message || "Unable to get recommendations."
        );
      }

      if (data.success === false) {
        throw new Error(
          data.message || "No recommendations could be generated."
        );
      }

      const results = Array.isArray(data.recommendations)
        ? data.recommendations
        : [];

      setRecommendations(results);

      if (results.length === 0) {
        setError(
          "No matching food options found. Try increasing your budget or changing your preferences."
        );
      }
    } catch (err) {
      console.error("Food recommendation error:", err);

      setError(
        err.message ||
          "Could not connect to the recommendation server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshBudget = () => {
    setBudget(getRemainingBudget());
    setError("");
  };

  return (
    <main className="food-discovery-page">

      {/* HERO SECTION */}
      <section className="food-discovery-hero">
        <div className="food-hero-content">
          <span className="food-hero-tag">
            SMART FOOD. SMART SPENDING.
          </span>

          <h1>
            Discover Food
            <br />
            <span>You’ll Love!</span> 🍽️
          </h1>

          <p>
            Tell us what you are craving. Our AI-powered
            recommendation system helps you discover food
            that matches your preferences and budget.
          </p>

          <div className="food-hero-points">
            <span>✓ Personalized suggestions</span>
            <span>✓ Budget-friendly choices</span>
          </div>
        </div>

        <div className="food-hero-illustration">
          <div className="food-hero-circle">
            🍱
          </div>

          <div className="food-hero-floating">
            <span>Made for you</span>
            <strong>Yummy + Affordable ✨</strong>
          </div>
        </div>
      </section>

      {/* DISCOVERY FORM */}
      <section className="food-discovery-container">

        <div className="food-search-heading">
          <span className="food-section-tag">
            FIND YOUR NEXT MEAL
          </span>

          <h2>What are you craving today?</h2>

          <p>
            Share your food preferences and let SmartBite
            find suitable options for you.
          </p>
        </div>

        <form
          className="food-discovery-form"
          onSubmit={discoverFood}
        >

          <div className="food-preference-group">
            <label htmlFor="food-preferences">
              Your food preferences
            </label>

            <textarea
              id="food-preferences"
              value={preferences}
              onChange={(event) =>
                setPreferences(event.target.value)
              }
              placeholder="Example: I want spicy Indian food, something tasty and affordable for lunch..."
              rows="4"
            />

            <span className="food-input-hint">
              Describe cuisine, taste, meal type or anything you like.
            </span>
          </div>

          <div className="food-filter-grid">

            <div className="food-filter-group">
              <label htmlFor="food-budget">
                Your available budget (₹)
              </label>

              <input
                id="food-budget"
                type="number"
                min="1"
                value={budget}
                onChange={(event) =>
                  setBudget(event.target.value)
                }
                placeholder="Enter budget"
              />

              <button
                className="food-refresh-budget"
                type="button"
                onClick={handleRefreshBudget}
              >
                ↻ Use remaining weekly budget
              </button>
            </div>

            <div className="food-filter-group">
              <label htmlFor="food-diet">
                Food preference
              </label>

              <select
                id="food-diet"
                value={dietType}
                onChange={(event) =>
                  setDietType(event.target.value)
                }
              >
                <option value="Vegetarian">Vegetarian</option>
                <option value="Non-Vegetarian">
                  Non-Vegetarian
                </option>
                <option value="Any">Any</option>
              </select>
            </div>

            <div className="food-filter-group">
              <label htmlFor="food-count">
                Number of suggestions
              </label>

              <select
                id="food-count"
                value={topN}
                onChange={(event) =>
                  setTopN(event.target.value)
                }
              >
                <option value="3">3 suggestions</option>
                <option value="5">5 suggestions</option>
                <option value="8">8 suggestions</option>
                <option value="10">10 suggestions</option>
              </select>
            </div>

          </div>

          <button
            className="food-discover-button"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="food-spinner" />
                Finding your food...
              </>
            ) : (
              <>
                ✨ Discover My Food
              </>
            )}
          </button>

          {error && (
            <div className="food-error-message" role="alert">
              ⚠️ {error}
            </div>
          )}

        </form>

        {/* RESULTS */}
        <section className="food-results-section">

          <div className="food-results-heading">
            <div>
              <span className="food-section-tag">
                PERSONALIZED FOR YOU
              </span>

              <h2>
                {searched
                  ? "Your Food Recommendations"
                  : "Ready to discover something delicious?"}
              </h2>

              <p>
                {searched
                  ? "Here are the food options returned by your recommendation system."
                  : "Your recommendations will appear here after you search."}
              </p>
            </div>

            {recommendations.length > 0 && (
              <span className="food-results-count">
                {recommendations.length} Found
              </span>
            )}
          </div>

          {loading && (
            <div className="food-loading-state">
              <div className="food-loading-icon">🍽️</div>
              <h3>Finding your perfect meal...</h3>
              <p>
                SmartBite is matching your preferences with your budget.
              </p>
            </div>
          )}

          {!loading && recommendations.length > 0 && (
            <div className="food-recommendation-grid">

              {recommendations.map((food, index) => {
                const similarity = Number(food.similarity || 0);
                const similarityPercent = Math.round(
                  similarity <= 1
                    ? similarity * 100
                    : similarity
                );

                return (
                  <article
                    className="food-recommendation-card"
                    key={food.food_id ?? `${food.name}-${index}`}
                  >

                    <div className="food-card-top">
                      <div className="food-card-emoji">
                        {food.diet_type?.toLowerCase().includes("non")
                          ? "🍗"
                          : "🥗"}
                      </div>

                      <span className="food-match-badge">
                        {similarityPercent}% match
                      </span>
                    </div>

                    <div className="food-card-content">

                      <span className="food-card-category">
                        {food.category || "Food recommendation"}
                      </span>

                      <h3>{food.name || "Food item"}</h3>

                      <p className="food-card-cuisine">
                        🌍 {food.cuisine || "Cuisine not specified"}
                      </p>

                      <div className="food-card-details">

                        <div>
                          <span>Price</span>
                          <strong>
                            {formatMoney(food.price)}
                          </strong>
                        </div>

                        <div>
                          <span>Calories</span>
                          <strong>
                            {food.calories != null
                              ? `${food.calories} kcal`
                              : "Not available"}
                          </strong>
                        </div>

                      </div>

                      <div className="food-card-footer">
                        <span>
                          {food.diet_type || "Food option"}
                        </span>

                        <span className="food-budget-friendly">
                          ✓ Budget checked
                        </span>
                      </div>

                    </div>
                  </article>
                );
              })}

            </div>
          )}

          {!loading &&
            searched &&
            recommendations.length === 0 &&
            !error && (
              <div className="food-empty-state">
                <span>🍜</span>
                <h3>No recommendations found</h3>
                <p>
                  Try different preferences or increase your budget.
                </p>
              </div>
            )}

          {!loading && !searched && (
            <div className="food-initial-state">
              <div className="food-initial-emoji">🍕</div>
              <h3>Your next favourite meal is waiting!</h3>
              <p>
                Enter your preferences above to get AI-powered
                food suggestions.
              </p>
            </div>
          )}

        </section>

        {/* SMART TIP */}
        <div className="food-discovery-tip">
          <span>💡</span>

          <div>
            <strong>SmartBite Tip</strong>
            <p>
              Choose food based on both your cravings and your
              available budget. A smart choice is a delicious choice!
            </p>
          </div>
        </div>

      </section>
    </main>
  );
}

export default FoodDiscovery;
