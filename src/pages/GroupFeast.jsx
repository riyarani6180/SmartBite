
import { useEffect, useMemo, useState } from "react";
import "./GroupFeast.css";

const MEMBER_STORAGE_KEY = "smartbiteGroupMembers";
const DASHBOARD_STORAGE_KEY = "smartbiteDashboard";

const MOODS = [
  { name: "All", emoji: "✨" },
  { name: "Spicy", emoji: "🌶️" },
  { name: "Comfort Food", emoji: "🍛" },
  { name: "Healthy", emoji: "🥗" },
  { name: "Sweet", emoji: "🍰" },
];

const FOODS = [
  {
    id: 1,
    name: "Veg Burger Combo",
    price: 299,
    mood: "Spicy",
    emoji: "🍔",
    description: "A tasty burger meal for your group.",
    category: "Group favourite",
  },
  {
    id: 2,
    name: "Paneer Pizza",
    price: 399,
    mood: "Comfort Food",
    emoji: "🍕",
    description: "Cheesy paneer pizza for sharing.",
    category: "Comfort meal",
  },
  {
    id: 3,
    name: "Veg Biryani Combo",
    price: 249,
    mood: "Comfort Food",
    emoji: "🍛",
    description: "Aromatic and flavourful biryani.",
    category: "Indian special",
  },
  {
    id: 4,
    name: "Healthy Meal Bowl",
    price: 199,
    mood: "Healthy",
    emoji: "🥗",
    description: "Fresh, balanced and nutritious.",
    category: "Healthy choice",
  },
  {
    id: 5,
    name: "Chocolate Dessert Box",
    price: 149,
    mood: "Sweet",
    emoji: "🍰",
    description: "A sweet ending for everyone.",
    category: "Dessert",
  },
  {
    id: 6,
    name: "Paneer Wrap Combo",
    price: 229,
    mood: "Spicy",
    emoji: "🌯",
    description: "A filling and delicious paneer wrap.",
    category: "Quick bite",
  },
  {
    id: 7,
    name: "Family Dosa Combo",
    price: 349,
    mood: "Comfort Food",
    emoji: "🥞",
    description: "Crispy dosas for a hungry group.",
    category: "South Indian",
  },
  {
    id: 8,
    name: "Fruit & Yogurt Bowl",
    price: 179,
    mood: "Healthy",
    emoji: "🍓",
    description: "A refreshing and light option.",
    category: "Fresh choice",
  },
];

const formatMoney = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

function getPersonalRemaining() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(DASHBOARD_STORAGE_KEY)
    );

    if (!saved) return 2000;

    const spent = Array.isArray(saved.expenses)
      ? saved.expenses.reduce(
          (sum, expense) =>
            sum + Number(expense.amount || 0),
          0
        )
      : 0;

    return Math.max(
      0,
      Number(saved.total ?? 2000) - spent
    );
  } catch (error) {
    console.error("Could not load personal budget:", error);
    return 2000;
  }
}

function loadMembers(personalRemaining) {
  try {
    const saved = JSON.parse(
      localStorage.getItem(MEMBER_STORAGE_KEY)
    );

    if (Array.isArray(saved) && saved.length > 0) {
      return saved.map((member) =>
        member.id === 1
          ? {
              ...member,
              name: "You",
              budget: personalRemaining,
            }
          : member
      );
    }
  } catch (error) {
    console.error("Could not load group members:", error);
  }

  return [
    {
      id: 1,
      name: "You",
      budget: personalRemaining,
    },
  ];
}

function GroupFeast() {
  const [personalRemaining] = useState(getPersonalRemaining);

  const [members, setMembers] = useState(() =>
    loadMembers(personalRemaining)
  );

  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [selectedMood, setSelectedMood] = useState("All");
  const [selectedFood, setSelectedFood] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  // Save members automatically.
  useEffect(() => {
    localStorage.setItem(
      MEMBER_STORAGE_KEY,
      JSON.stringify(members)
    );
  }, [members]);

  // Combined group budget.
  const totalBudget = useMemo(
    () =>
      members.reduce(
        (sum, member) => sum + Number(member.budget || 0),
        0
      ),
    [members]
  );

  // Filter meals according to group budget and mood.
  const recommendations = useMemo(
    () =>
      FOODS.filter((food) => {
        const fitsBudget = food.price <= totalBudget;

        const matchesMood =
          selectedMood === "All" ||
          food.mood === selectedMood;

        return fitsBudget && matchesMood;
      }),
    [totalBudget, selectedMood]
  );

  // Add a friend.
  const addMember = (event) => {
    event.preventDefault();

    const friendBudget = Number(budget);

    if (!name.trim()) {
      setMessageType("error");
      setMessage("Please enter your friend's name.");
      return;
    }

    if (
      !Number.isFinite(friendBudget) ||
      friendBudget <= 0
    ) {
      setMessageType("error");
      setMessage("Please enter a valid individual budget.");
      return;
    }

    const duplicate = members.some(
      (member) =>
        member.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (duplicate) {
      setMessageType("error");
      setMessage("This member is already in your group.");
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

    setMessageType("success");
    setMessage(`${name.trim()} added to your group!`);
  };

  // Remove a friend.
  const removeMember = (id) => {
    setMembers((previous) =>
      previous.filter((member) => member.id !== id)
    );

    if (selectedFood) {
      setSelectedFood(null);
    }

    setMessageType("success");
    setMessage("Group member removed.");
  };

  // Select a group meal.
  const chooseFood = (food) => {
    setSelectedFood(food);
    setMessageType("success");
    setMessage(`${food.name} selected for your group!`);
  };

  const splitAmount =
    selectedFood && members.length > 0
      ? selectedFood.price / members.length
      : 0;

  const groupBudgetUsed =
    selectedFood && totalBudget > 0
      ? (selectedFood.price / totalBudget) * 100
      : 0;

  return (
    <main className="group-page">

      {/* HERO */}
      <section className="group-hero">
        <div className="group-hero-content">
          <span className="group-eyebrow">
            SMARTBITE GROUP FEAST
          </span>

          <h1>
            Good Food.
            <br />
            Great Friends. <span>❤️</span>
          </h1>

          <p>
            Bring your friends together, combine your budgets
            and discover a meal everyone can enjoy.
          </p>

          <div className="group-hero-points">
            <span>✓ Combine budgets</span>
            <span>✓ Explore group meals</span>
            <span>✓ Split the cost</span>
          </div>
        </div>

        <div className="group-hero-visual">
          <div className="group-hero-emoji">🍕</div>

          <div className="group-floating-card">
            <span>Friends + Food</span>
            <strong>Perfect combination!</strong>
          </div>
        </div>
      </section>

      <div className="group-container">

        {/* GROUP BUDGET SUMMARY */}
        <section className="group-budget-card">
          <div className="group-budget-top">
            <div>
              <span className="group-budget-label">
                💰 COMBINED GROUP BUDGET
              </span>

              <h2>{formatMoney(totalBudget)}</h2>

              <p>
                Available spending amount contributed by
                your group members.
              </p>
            </div>

            <div className="group-budget-icon">👯</div>
          </div>

          <div className="group-budget-bottom">
            <div>
              <span>Group members</span>
              <strong>{members.length}</strong>
            </div>

            <div>
              <span>Your personal budget</span>
              <strong>{formatMoney(personalRemaining)}</strong>
            </div>

            <div>
              <span>Average per member</span>
              <strong>
                {formatMoney(
                  members.length
                    ? totalBudget / members.length
                    : 0
                )}
              </strong>
            </div>
          </div>
        </section>

        {/* BUILD YOUR GROUP */}
        <section className="group-panel">

          <div className="group-panel-heading">
            <div>
              <span className="group-section-label">
                YOUR FOOD CREW
              </span>

              <h2>👯 Build Your Group</h2>

              <p>
                Add your friends and enter how much each person
                wants to contribute.
              </p>
            </div>

            <span className="group-member-count">
              {members.length} Members
            </span>
          </div>

          <form
            className="group-member-form"
            onSubmit={addMember}
          >
            <div className="group-field">
              <label htmlFor="friend-name">
                Friend's name
              </label>

              <input
                id="friend-name"
                type="text"
                placeholder="Enter friend's name"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
              />
            </div>

            <div className="group-field">
              <label htmlFor="friend-budget">
                Individual budget (₹)
              </label>

              <input
                id="friend-budget"
                type="number"
                min="1"
                placeholder="Enter budget"
                value={budget}
                onChange={(event) =>
                  setBudget(event.target.value)
                }
              />
            </div>

            <button type="submit" className="group-add-button">
              + Add Friend
            </button>
          </form>

          {message && (
            <div
              className={`group-message ${messageType}`}
              role="status"
            >
              {message}
            </div>
          )}

          <div className="group-member-list">
            {members.map((member, index) => (
              <article
                className="group-member-card"
                key={member.id}
              >
                <div className="group-member-info">
                  <div className="group-member-avatar">
                    {member.id === 1 ? "😊" : "👤"}
                  </div>

                  <div className="group-member-details">
                    <strong>{member.name}</strong>

                    <span>
                      {member.id === 1
                        ? "You · Personal budget"
                        : `Member ${index + 1}`}
                    </span>
                  </div>
                </div>

                <div className="group-member-budget">
                  <strong>{formatMoney(member.budget)}</strong>

                  {member.id !== 1 && (
                    <button
                      type="button"
                      onClick={() => removeMember(member.id)}
                      aria-label={`Remove ${member.name}`}
                      title={`Remove ${member.name}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* MOOD FILTER */}
        <section className="group-panel">

          <div className="group-panel-heading">
            <div>
              <span className="group-section-label">
                FOOD PREFERENCES
              </span>

              <h2>🍽️ What does your group crave?</h2>

              <p>
                Select a mood to find meals that match your group.
              </p>
            </div>
          </div>

          <div className="group-moods">
            {MOODS.map((mood) => (
              <button
                type="button"
                key={mood.name}
                className={
                  selectedMood === mood.name
                    ? "group-mood-button active-mood"
                    : "group-mood-button"
                }
                onClick={() => setSelectedMood(mood.name)}
              >
                <span>{mood.emoji}</span>
                {mood.name}
              </button>
            ))}
          </div>
        </section>

        {/* MEAL RECOMMENDATIONS */}
        <section className="group-panel group-recommendations">

          <div className="group-results-heading">
            <div>
              <span className="group-section-label">
                MADE FOR YOUR GROUP
              </span>

              <h2>Group Feast Recommendations</h2>

              <p>
                Meals that fit your combined group budget.
              </p>
            </div>

            <span className="group-results-count">
              {recommendations.length} Options
            </span>
          </div>

          {recommendations.length > 0 ? (
            <div className="group-food-grid">
              {recommendations.map((food) => (
                <article
                  className={`group-food-card ${
                    selectedFood?.id === food.id
                      ? "selected-group-food"
                      : ""
                  }`}
                  key={food.id}
                >
                  <div className="group-food-visual">
                    <span className="group-food-emoji">
                      {food.emoji}
                    </span>

                    <span className="group-food-category">
                      {food.category}
                    </span>
                  </div>

                  <div className="group-food-details">
                    <span className="group-food-mood">
                      {food.mood}
                    </span>

                    <h3>{food.name}</h3>

                    <p>{food.description}</p>

                    <div className="group-food-price-row">
                      <div>
                        <span>Meal price</span>
                        <strong>{formatMoney(food.price)}</strong>
                      </div>

                      <div>
                        <span>Per person</span>
                        <strong>
                          {formatMoney(
                            food.price / members.length
                          )}
                        </strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="group-choose-button"
                      onClick={() => chooseFood(food)}
                    >
                      {selectedFood?.id === food.id
                        ? "✓ Selected"
                        : "Choose this meal →"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="group-empty">
              <span>🍽️</span>
              <h3>No meals match your group right now.</h3>
              <p>
                Add more budget or select another food mood.
              </p>
            </div>
          )}

          <p className="group-demo-note">
            * These are sample meal prices for the prototype,
            not live restaurant listings. Taxes and delivery
            charges are not included.
          </p>
        </section>

        {/* SELECTED MEAL SUMMARY */}
        {selectedFood && (
          <section className="group-selected-panel">

            <div className="group-selected-heading">
              <div>
                <span className="group-section-label">
                  YOUR GROUP'S PICK
                </span>

                <h2>🎉 Meal Selected!</h2>

                <p>
                  Here's a preview of how your group can split
                  the selected meal cost.
                </p>
              </div>

              <button
                type="button"
                className="group-clear-selection"
                onClick={() => setSelectedFood(null)}
              >
                Clear selection ✕
              </button>
            </div>

            <div className="group-selected-summary">
              <div className="group-selected-food">
                <span>{selectedFood.emoji}</span>

                <div>
                  <strong>{selectedFood.name}</strong>
                  <p>{selectedFood.mood}</p>
                </div>
              </div>

              <div className="group-selected-stat">
                <span>Total meal price</span>
                <strong>{formatMoney(selectedFood.price)}</strong>
              </div>

              <div className="group-selected-stat">
                <span>Equal share per person</span>
                <strong>{formatMoney(splitAmount)}</strong>
              </div>

              <div className="group-selected-stat">
                <span>Group budget used</span>
                <strong>
                  {groupBudgetUsed.toFixed(1)}%
                </strong>
              </div>
            </div>

            <div className="group-split-note">
              💡 Each member's estimated share is
              {" "}{formatMoney(splitAmount)}.
              This is an equal-split preview, not a payment
              or booking transaction.
            </div>
          </section>
        )}

        {/* SMART TIP */}
        <div className="group-tip">
          <span>💡</span>

          <div>
            <strong>SmartBite Group Tip</strong>

            <p>
              Agree on a comfortable contribution before ordering.
              A little planning makes group meals easier and
              helps everyone stay within budget!
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}

export default GroupFeast;
