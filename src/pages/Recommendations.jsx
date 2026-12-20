
import { useEffect, useState } from "react";
import "./Recommendations.css";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const DEFAULT_BUDGET = 500;

function getSavedBudget() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("smartbiteDashboard")
    );

    if (saved && Number.isFinite(Number(saved.total))) {
      return Number(saved.total);
    }
  } catch (error) {
    console.error("Could not read saved budget:", error);
  }

  return DEFAULT_BUDGET;
}

function formatMoney(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}

function getSimilarity(value) {
  const score = Number(value);

  if (!Number.isFinite(score)) return null;

  // Supports either a 0–1 score or a 0–100 score.
  return Math.round(score <= 1 ? score * 100 : score);
}

function Recommendations() {
  const [preferences, setPreferences] = useState("");
  const [budget, setBudget] = useState(getSavedBudget);
  const [dietType, setDietType] = useState("Vegetarian");
  const [topN, setTopN] = useState("5");

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Keep budget synchronized when the Dashboard budget changes
  // and the user returns to this page.
  useEffect(() => {
    const updateBudget = () => {
      setBudget(getSavedBudget());
    };

    window.addEventListener("focus", updateBudget);

    return () => {
      window.removeEventListener("focus", updateBudget);
    };
  }, []);

  const handleRecommendation = async (event) => {
    event.preventDefault();

    setError("");
    setRecommendations([]);
    setHasSearched(false);

    const numericBudget = Number(budget);

    if (!preferences.trim()) {
      setError("Please describe what food you are looking for.");
      return;
    }

    if (
      !Number.isFinite(numericBudget) ||
      numericBudget <= 0
    ) {
      setError("Please enter a valid food budget.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/recommend`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            preferences: preferences.trim(),
            budget: numericBudget,
            diet_type: dietType,
            top_n: Number(topN),
          }),
        }
      );

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok) {
        const detail = data.detail || data.message;

        throw new Error(
          typeof detail === "string"
            ? detail
            : "Could not generate recommendations."
        );
      }

      if (data.success === false) {
        throw new Error(
          data.message || "No recommendations could be generated."
        );
      }

      if (!Array.isArray(data.recommendations)) {
        throw new Error(
          "Unexpected API response. Expected a recommendations list."
        );
      }

      setRecommendations(data.recommendations);
      setHasSearched(true);
    } catch (err) {
      console.error("Recommendation API error:", err);

      setError(
        err.message ||
          "Unable to connect to the recommendation service."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPreferences("");
    setBudget(getSavedBudget());
    setDietType("Vegetarian");
    setTopN("5");
    setRecommendations([]);
    setError("");
    setHasSearched(false);
  };

  return (
    <main className="recommendations-page">

      {/* HERO SECTION */}
      <section className="recommendations-hero">
        <div className="recommendations-hero-content">
          <span className="recommendations-eyebrow">
            SMART FOOD. SMARTER CHOICES.
          </span>

          <h1>
            Discover Food
            <br />
            <span>Made for You! 🍽️</span>
          </h1>

          <p>
            Tell us what you are craving, set your budget
            and let our AI recommendation engine find
            suitable food options for you.
          </p>

          <div className="recommendations-hero-tags">
            <span>🤖 AI Powered</span>
            <span>💰 Budget Friendly</span>
            <span>❤️ Personalized</span>
          </div>
        </div>

        <div className="recommendations-hero-art">
          <span>🍕</span>
          <span>🥗</span>
          <span>🍔</span>
        </div>
      </section>

      <div className="recommendations-container">

        {/* SEARCH FORM */}
        <section className="recommendation-form-card">

          <div className="recommendation-heading">
            <div>
              <span className="recommendations-section-label">
                PERSONALIZE YOUR SEARCH
              </span>

              <h2>What would you like to eat?</h2>

              <p>
                Enter your preferences and let AI do the searching.
              </p>
            </div>

            <span className="recommendation-heading-icon">
              ✨
            </span>
          </div>

          <form
            className="recommendation-form"
            onSubmit={handleRecommendation}
          >

            <div className="recommendation-field">
              <label htmlFor="food-preferences">
                Your Food Preferences
              </label>

              <textarea
                id="food-preferences"
                rows="3"
                placeholder="Example: I want spicy Indian food for lunch, preferably paneer or rice..."
                value={preferences}
                onChange={(event) =>
                  setPreferences(event.target.value)
                }
              />

              <small>
                Describe your cravings, cuisine or preferred meal.
              </small>
            </div>

            <div className="recommendation-form-grid">

              <div className="recommendation-field">
                <label htmlFor="food-budget">
                  Your Budget (₹)
                </label>

                <input
                  id="food-budget"
                  type="number"
                  min="1"
                  placeholder="Enter your budget"
                  value={budget}
                  onChange={(event) =>
                    setBudget(event.target.value)
                  }
                />
              </div>

              <div className="recommendation-field">
                <label htmlFor="diet-type">
                  Food Preference
                </label>

                <select
                  id="diet-type"
                  value={dietType}
                  onChange={(event) =>
                    setDietType(event.target.value)
                  }
                >
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Non-Vegetarian">
                    Non-Vegetarian
                  </option>
                  <option value="Vegan">Vegan</option>
                  <option value="Any">Any</option>
                </select>
              </div>

              <div className="recommendation-field">
                <label htmlFor="top-n">
                  Number of Suggestions
                </label>

                <select
                  id="top-n"
                  value={topN}
                  onChange={(event) =>
                    setTopN(event.target.value)
                  }
                >
                  <option value="3">3 Suggestions</option>
                  <option value="5">5 Suggestions</option>
                  <option value="8">8 Suggestions</option>
                  <option value="10">10 Suggestions</option>
                </select>
              </div>

            </div>

            {error && (
              <div className="recommendation-error" role="alert">
                ⚠️ {error}
              </div>
            )}

            <div className="recommendation-actions">
              <button
                type="submit"
                className="recommendation-submit"
                disabled={loading}
              >
                {loading
                  ? "Finding Your Food..."
                  : "✨ Get AI Recommendations"}
              </button>

              <button
                type="button"
                className="recommendation-reset"
                onClick={handleReset}
                disabled={loading}
              >
                Reset
              </button>
            </div>

          </form>
        </section>

        {/* RESULTS */}
        <section className="recommendation-results">

          <div className="recommendation-results-heading">
            <div>
              <span className="recommendations-section-label">
                YOUR PERSONALIZED PICKS
              </span>

              <h2>Recommended for You</h2>

              <p>
                Food suggestions generated by the SmartBite
                recommendation engine.
              </p>
            </div>

            {hasSearched && (
              <span className="recommendation-count">
                {recommendations.length} Results
              </span>
            )}
          </div>

          {loading && (
            <div className="recommendation-state">
              <div className="recommendation-loader" />
              <h3>Finding your perfect meal...</h3>
              <p>
                Our recommendation engine is checking your
                preferences and budget.
              </p>
            </div>
          )}

          {!loading && hasSearched && recommendations.length === 0 && (
            <div className="recommendation-state">
              <span>🍽️</span>
              <h3>No matching food found</h3>
              <p>
                Try increasing your budget or changing your
                food preferences.
              </p>
            </div>
          )}

          {!loading && !hasSearched && recommendations.length === 0 && (
            <div className="recommendation-empty">
              <div className="recommendation-empty-icon">
                🔎
              </div>

              <h3>Your next favourite meal is waiting!</h3>

              <p>
                Enter your food preferences above and click
                Get AI Recommendations to see your results.
              </p>
            </div>
          )}

          {!loading && recommendations.length > 0 && (
            <div className="recommendation-food-grid">
              {recommendations.map((food, index) => {
                const name =
                  food.name || food.food || "Food option";

                const price = Number(
                  food.price ?? food.menu_price ?? 0
                );

                const similarity = getSimilarity(
                  food.similarity ?? food.confidence
                );

                return (
                  <article
                    className="recommendation-food-card"
                    key={food.food_id ?? `${name}-${index}`}
                  >
                    <div className="recommendation-food-top">
                      <span className="recommendation-food-number">
                        #{index + 1}
                      </span>

                      <span className="recommendation-food-emoji">
                        🍽️
                      </span>

                      {similarity !== null && (
                        <span className="recommendation-match">
                          {similarity}% Match
                        </span>
                      )}
                    </div>

                    <div className="recommendation-food-content">

                      <h3>{name}</h3>

                      <div className="recommendation-food-meta">
                        {food.cuisine && (
                          <span>🌍 {food.cuisine}</span>
                        )}

                        {food.category && (
                          <span>🍴 {food.category}</span>
                        )}

                        {food.diet_type && (
                          <span>🥬 {food.diet_type}</span>
                        )}
                      </div>

                      <div className="recommendation-food-stats">

                        <div>
                          <span>Menu Price</span>
                          <strong>
                            {formatMoney(price)}
                          </strong>
                        </div>

                        {food.calories !== undefined &&
                          food.calories !== null && (
                            <div>
                              <span>Calories</span>
                              <strong>
                                {food.calories} kcal
                              </strong>
                            </div>
                          )}

                      </div>

                      {food.reason && (
                        <div className="recommendation-reason">
                          <strong>Why we recommend it</strong>
                          <p>{food.reason}</p>
                        </div>
                      )}

                      {food.estimated_total !== undefined && (
                        <div className="recommendation-estimated-total">
                          <span>Estimated total</span>
                          <strong>
                            {formatMoney(food.estimated_total)}
                          </strong>
                        </div>
                      )}

                      {similarity !== null && (
                        <div className="recommendation-match-bar">
                          <div>
                            <span>Preference match</span>
                            <strong>{similarity}%</strong>
                          </div>

                          <div className="recommendation-track">
                            <div
                              className="recommendation-fill"
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.max(0, similarity)
                                )}%`,
                              }}
                            />
                          </div>
                        </div>
                      )}

                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <p className="recommendation-disclaimer">
            AI recommendations are suggestions based on the
            information returned by the backend. Prices and
            estimated totals may vary from actual restaurant
            prices and checkout charges.
          </p>

        </section>

        {/* SMART TIP */}
        <div className="recommendation-smart-tip">
          <span>💡</span>

          <div>
            <strong>SmartBite Tip</strong>
            <p>
              Set a realistic budget before choosing your meal.
              A little planning helps you enjoy good food without
              overspending.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Recommendations;
