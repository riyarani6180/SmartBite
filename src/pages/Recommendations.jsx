
import { useEffect, useState } from "react";
import "./Recommendations.css";
import { getFoods } from "../services/api";

function Recommendations() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFoods() {
      try {
        const data = await getFoods();
        setFoods(data);
      } catch (err) {
        setError("Could not load food recommendations.");
      } finally {
        setLoading(false);
      }
    }

    loadFoods();
  }, []);

  const sortedFoods = [...foods].sort(
    (a, b) => a.price - b.price
  );

  return (
    <div className="recommendations-page">
      <div className="recommendations-heading">
        <h1>Smart Recommendations 🍽️</h1>
        <p>Delicious food choices that respect your budget!</p>
      </div>

      {loading && <p>Finding your food recommendations...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="recommendations-grid">
          {sortedFoods.map(food => (
            <div className="recommendation-card" key={food.id}>
              <div className="food-emoji">🍽️</div>

              <h3>{food.name}</h3>

              <p>🍴 {food.cuisine}</p>
              <p>😊 {food.mood}</p>

              <h2>₹{food.price}</h2>

              <span>Budget-friendly choice</span>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && foods.length === 0 && (
        <p>No recommendations available right now.</p>
      )}
    </div>
  );
}

export default Recommendations;
