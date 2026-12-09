
import { useState, useEffect } from "react";
import "./FoodDiscovery.css";
import { getFoods } from "../services/api";

function FoodDiscovery() {
  const [search, setSearch] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [selectedMood, setSelectedMood] = useState("All");
  const [maxPrice, setMaxPrice] = useState(300);
  const [sortOrder, setSortOrder] = useState("low");

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Track which food's price breakdown is open
  const [selectedFoodId, setSelectedFoodId] = useState(null);

  // Read remaining personal budget
  const [remainingBudget] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("smartbiteDashboard")
      );

      if (!saved) return 700;

      const spent = (saved.expenses || []).reduce(
        (sum, expense) => sum + Number(expense.amount || 0),
        0
      );

      return Number(saved.total ?? 2000) - spent;
    } catch (error) {
      console.error("Could not load budget:", error);
      return 700;
    }
  });

  // Fetch food items from backend
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const data = await getFoods();
        setFoods(data);
        setError("");
      } catch (err) {
        console.error("Error fetching foods:", err);
        setError(
          "Unable to load food items. Please check your backend."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  // Calculate estimated final payable price
  const getPriceBreakdown = (food) => {
    const itemPrice = Number(food.price);

    const deliveryFee = 30;
    const platformFee = 10;
    const tax = Math.round(itemPrice * 0.05);

    const discount = itemPrice >= 150 ? 20 : 10;

    const finalPrice =
      itemPrice +
      deliveryFee +
      platformFee +
      tax -
      discount;

    return {
      itemPrice,
      deliveryFee,
      platformFee,
      tax,
      discount,
      finalPrice,
    };
  };

  // Filter and sort food items
  const filteredFoods = foods
    .filter((food) => {
      const matchesSearch = food.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCuisine =
        selectedCuisine === "All" ||
        food.cuisine === selectedCuisine;

      const matchesMood =
        selectedMood === "All" ||
        food.mood.toLowerCase() === selectedMood.toLowerCase();

      const matchesPrice = food.price <= maxPrice;

      return (
        matchesSearch &&
        matchesCuisine &&
        matchesMood &&
        matchesPrice
      );
    })
    .sort((a, b) =>
      sortOrder === "low"
        ? a.price - b.price
        : b.price - a.price
    );

  // Reset filters
  function resetFilters() {
    setSearch("");
    setSelectedCuisine("All");
    setSelectedMood("All");
    setMaxPrice(300);
    setSortOrder("low");
    setSelectedFoodId(null);
  }

  // Loading screen
  if (loading) {
    return (
      <div className="discovery-page">
        <h2>Loading delicious food... 🍕</h2>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="discovery-page">
        <h2>{error}</h2>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="discovery-page">

      {/* HERO */}
      <section className="discovery-hero">
        <span>SMART FOOD DISCOVERY</span>

        <h1>Find Your Perfect Bite 🍽️</h1>

        <p>
          Your cravings, your budget, your choice.
          Discover food that makes you happy!
        </p>

        <input
          type="text"
          placeholder="🔍 Search for food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <p>
          💰 Your remaining budget: ₹
          {remainingBudget.toLocaleString("en-IN")}
        </p>
      </section>

      <section className="discovery-content">

        {/* FILTER PANEL */}
        <div className="filter-panel">
          <h2>Filters</h2>

          <label>Cuisine</label>

          <select
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
          >
            <option value="All">All Cuisines</option>
            <option value="North Indian">North Indian</option>
            <option value="South Indian">South Indian</option>
            <option value="Fast Food">Fast Food</option>
            <option value="Healthy">Healthy</option>
            <option value="Desserts">Desserts</option>
          </select>

          <label>Food Mood</label>

          <select
            value={selectedMood}
            onChange={(e) => setSelectedMood(e.target.value)}
          >
            <option value="All">All Moods</option>
            <option value="Spicy">🌶️ Spicy</option>
            <option value="Comfort Food">🍛 Comfort Food</option>
            <option value="Healthy">🥗 Healthy</option>
            <option value="Sweet">🍰 Sweet</option>
          </select>

          <label>Maximum Price: ₹{maxPrice}</label>

          <input
            type="range"
            min="50"
            max="300"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />

          <label>Sort By</label>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

          <button
            className="reset-btn"
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        </div>

        {/* FOOD RESULTS */}
        <div className="discovery-results">

          <div className="results-heading">
            <div>
              <h2>Explore Food</h2>
              <p>{filteredFoods.length} meals found</p>
            </div>
          </div>

          <div className="discovery-grid">

            {filteredFoods.length > 0 ? (
              filteredFoods.map((food) => {
                const price = getPriceBreakdown(food);
                const isExpanded = selectedFoodId === food.id;
                const isAffordable =
                  price.finalPrice <= remainingBudget;

                return (
                  <div className="discovery-card" key={food.id}>

                    <div className="food-emoji">
                      {food.emoji || "🍽️"}
                    </div>

                    <div className="discovery-card-details">

                      <span>{food.cuisine}</span>

                      <h3>{food.name}</h3>

                      <p>{food.description || food.mood}</p>

                      <div className="discovery-card-bottom">
                        <strong>₹{food.price}</strong>

                        <button
                          onClick={() =>
                            setSelectedFoodId(
                              isExpanded ? null : food.id
                            )
                          }
                        >
                          {isExpanded ? "Hide Price" : "Final Price"}
                        </button>
                      </div>

                      {/* FINAL PAYABLE CALCULATOR */}
                      {isExpanded && (
                        <div className="price-breakdown">

                          <h3>🧾 Order Price Breakdown</h3>

                          <div>
                            <span>Menu Price</span>
                            <strong>₹{price.itemPrice}</strong>
                          </div>

                          <div>
                            <span>Delivery Fee</span>
                            <strong>₹{price.deliveryFee}</strong>
                          </div>

                          <div>
                            <span>Platform Fee</span>
                            <strong>₹{price.platformFee}</strong>
                          </div>

                          <div>
                            <span>Estimated Tax (5%)</span>
                            <strong>₹{price.tax}</strong>
                          </div>

                          <div>
                            <span>Demo Discount</span>
                            <strong className="discount-text">
                              -₹{price.discount}
                            </strong>
                          </div>

                          <hr />

                          <div className="final-price-row">
                            <strong>Final Payable</strong>
                            <strong>
                              ₹{price.finalPrice}
                            </strong>
                          </div>

                          <p className={
                            isAffordable
                              ? "affordable-message"
                              : "unaffordable-message"
                          }>
                            {isAffordable
                              ? "✅ Fits your remaining budget!"
                              : "⚠️ Exceeds your remaining budget!"}
                          </p>

                          <button
                            className="choose-food-btn"
                            disabled={!isAffordable}
                            onClick={() =>
                              alert(
                                `${food.name} selected! Estimated payable: ₹${price.finalPrice}`
                              )
                            }
                          >
                            {isAffordable
                              ? "Choose This Food"
                              : "Outside Your Budget"}
                          </button>

                        </div>
                      )}

                    </div>
                  </div>
                );
              })
            ) : (
              <div className="no-food">
                <h3>😕 No food found!</h3>
                <p>Try changing your search or filters.</p>
              </div>
            )}

          </div>

          <p className="discovery-note">
            Demo food items and illustrative prices.
            Charges and discounts are estimates, not live Swiggy data.
          </p>

        </div>
      </section>
    </main>
  );
}

export default FoodDiscovery;
