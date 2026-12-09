
import { useState, useEffect } from "react";
import "./GroupFeast.css";

function GroupFeast() {
  // Get the latest personal budget from Dashboard
  const [personalRemaining] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("smartbiteDashboard")
      );

      if (!saved) return 2000;

      const spent = (saved.expenses || []).reduce(
        (sum, expense) => sum + Number(expense.amount || 0),
        0
      );

      return Math.max(0, Number(saved.total || 2000) - spent);
    } catch (error) {
      console.error("Could not load personal budget:", error);
      return 2000;
    }
  });

  // Load saved group members
  const [members, setMembers] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("smartbiteGroupMembers")
      );

      if (Array.isArray(saved) && saved.length > 0) {
        return saved.map((member) =>
          member.id === 1
            ? { ...member, name: "You", budget: personalRemaining }
            : member
        );
      }
    } catch (error) {
      console.error("Could not load group members:", error);
    }

    return [
      { id: 1, name: "You", budget: personalRemaining },
    ];
  });

  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [selectedMood, setSelectedMood] = useState("All");

  // Save group members automatically
  useEffect(() => {
    localStorage.setItem(
      "smartbiteGroupMembers",
      JSON.stringify(members)
    );
  }, [members]);

  // Add a friend
  const addMember = (e) => {
    e.preventDefault();

    const friendBudget = Number(budget);

    if (
      !name.trim() ||
      !Number.isFinite(friendBudget) ||
      friendBudget <= 0
    ) {
      alert("Please enter a valid name and budget!");
      return;
    }

    setMembers((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: name.trim(),
        budget: friendBudget,
      },
    ]);

    setName("");
    setBudget("");
  };

  // Remove a friend
  const removeMember = (id) => {
    setMembers((previous) =>
      previous.filter((member) => member.id !== id)
    );
  };

  // Calculate combined budget
  const totalBudget = members.reduce(
    (sum, member) => sum + member.budget,
    0
  );

  // Demo food items
  const foods = [
    {
      name: "Veg Burger Combo",
      price: 299,
      mood: "Spicy",
      emoji: "🍔",
      description: "A tasty burger meal to share",
    },
    {
      name: "Paneer Pizza",
      price: 399,
      mood: "Comfort Food",
      emoji: "🍕",
      description: "Cheesy paneer pizza",
    },
    {
      name: "Veg Biryani Combo",
      price: 249,
      mood: "Comfort Food",
      emoji: "🍛",
      description: "Aromatic and delicious",
    },
    {
      name: "Healthy Meal Bowl",
      price: 199,
      mood: "Healthy",
      emoji: "🥗",
      description: "Fresh and nutritious",
    },
    {
      name: "Chocolate Dessert Box",
      price: 149,
      mood: "Sweet",
      emoji: "🍰",
      description: "A sweet ending to your meal",
    },
    {
      name: "Paneer Wrap Combo",
      price: 229,
      mood: "Spicy",
      emoji: "🌯",
      description: "A filling paneer wrap",
    },
  ];

  // Filter food using group budget and mood
  const recommendations = foods.filter((food) => {
    const fitsBudget = food.price <= totalBudget;

    const matchesMood =
      selectedMood === "All" || food.mood === selectedMood;

    return fitsBudget && matchesMood;
  });

  return (
    <main className="group-page">

      {/* HERO */}
      <section className="group-hero">
        <span>SMARTBITE GROUP FEAST</span>
        <h1>Good Food. Great Friends. ❤️</h1>
        <p>
          Bring your friends together, combine your budgets
          and discover a meal everyone can enjoy!
        </p>
      </section>

      <section className="group-container">

        {/* GROUP BUDGET */}
        <div className="group-budget-card">
          <span>💰 COMBINED GROUP BUDGET</span>

          <h2>₹{totalBudget.toLocaleString("en-IN")}</h2>

          <p>{members.length} group member(s)</p>

          <p>
            Your available personal budget: ₹
            {personalRemaining.toLocaleString("en-IN")}
          </p>
        </div>

        {/* ADD MEMBERS */}
        <div className="members-section">
          <h2>👯 Build Your Group</h2>

          <p>
            Add your friends and their individual food budgets.
          </p>

          <form className="member-form" onSubmit={addMember}>
            <input
              type="text"
              placeholder="Friend's name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="number"
              min="1"
              placeholder="Budget ₹"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />

            <button type="submit">+ Add Friend</button>
          </form>

          <div className="member-list">
            {members.map((member) => (
              <div className="member-card" key={member.id}>
                <div>
                  <span className="member-avatar">👤</span>

                  <div>
                    <strong>{member.name}</strong>
                    <p>
                      Budget: ₹
                      {member.budget.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {member.id !== 1 && (
                  <button
                    type="button"
                    onClick={() => removeMember(member.id)}
                    aria-label={`Remove ${member.name}`}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* MOOD SELECTION */}
        <div className="group-mood-section">
          <h2>🍽️ What does your group crave?</h2>

          <div className="group-moods">
            {[
              { name: "All", emoji: "✨" },
              { name: "Spicy", emoji: "🌶️" },
              { name: "Comfort Food", emoji: "🍛" },
              { name: "Healthy", emoji: "🥗" },
              { name: "Sweet", emoji: "🍰" },
            ].map((mood) => (
              <button
                type="button"
                key={mood.name}
                className={
                  selectedMood === mood.name ? "active-mood" : ""
                }
                onClick={() => setSelectedMood(mood.name)}
              >
                {mood.emoji} {mood.name}
              </button>
            ))}
          </div>
        </div>

        {/* RECOMMENDATIONS */}
        <div className="group-recommendations">
          <div className="group-results-heading">
            <div>
              <span>MADE FOR YOUR GROUP</span>
              <h2>Group Feast Recommendations</h2>
            </div>

            <strong>
              ₹{totalBudget.toLocaleString("en-IN")} Budget
            </strong>
          </div>

          <div className="group-food-grid">
            {recommendations.length > 0 ? (
              recommendations.map((food) => (
                <div className="group-food-card" key={food.name}>
                  <div className="group-food-emoji">
                    {food.emoji}
                  </div>

                  <div className="group-food-details">
                    <span>{food.mood}</span>
                    <h3>{food.name}</h3>
                    <p>{food.description}</p>

                    <div>
                      <strong>₹{food.price}</strong>

                      <button
                        type="button"
                        onClick={() =>
                          alert(
                            `${food.name} selected for your group!`
                          )
                        }
                      >
                        Choose
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="group-empty">
                No meals fit your group budget and mood.
                Try adding more budget or changing your mood.
              </p>
            )}
          </div>

          <p className="group-demo-note">
            Demo meal prices, not live Swiggy listings.
            Taxes and delivery charges are not included.
          </p>
        </div>

      </section>
    </main>
  );
}

export default GroupFeast;
