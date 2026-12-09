
import { useState } from "react";
import "./Chatbot.css";
import { getFoodsByBudget } from "../services/api";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hey! 👋 I'm SmartBite AI. Tell me your budget, mood, or food cravings. I'll help you find something delicious!"
    }
  ]);

  // Get remaining weekly budget
  function getRemainingBudget() {
    try {
      const saved = JSON.parse(
        localStorage.getItem("smartbiteDashboard")
      );

      if (!saved) return 700;

      const total = Number(saved.total ?? 2000);

      const spent = (saved.expenses || []).reduce(
        (sum, expense) => sum + Number(expense.amount || 0),
        0
      );

      return Math.max(0, total - spent);
    } catch (error) {
      console.error("Could not read budget:", error);
      return 700;
    }
  }

  // Detect budget from user's message
  function getUserBudget(userMessage) {
    const match = userMessage.match(
      /(?:₹|rs\.?|rupees?\s*)(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:rupees?|rs\.?|₹)/i
    );

    if (match) {
      return Number(match[1] || match[2]);
    }

    return getRemainingBudget();
  }

  // Filter food by mood, cuisine and price preference
  function filterFoods(foods, userMessage) {
    const lowerMessage = userMessage.toLowerCase();

    let filteredFoods = [...foods];

    // 1. Filter by mood
    if (lowerMessage.includes("spicy")) {
      filteredFoods = filteredFoods.filter(
        food => food.mood === "Spicy"
      );
    } else if (lowerMessage.includes("healthy")) {
      filteredFoods = filteredFoods.filter(
        food => food.mood === "Healthy"
      );
    } else if (
      lowerMessage.includes("sweet") ||
      lowerMessage.includes("dessert")
    ) {
      filteredFoods = filteredFoods.filter(
        food => food.mood === "Sweet"
      );
    } else if (lowerMessage.includes("comfort")) {
      filteredFoods = filteredFoods.filter(
        food => food.mood === "Comfort Food"
      );
    }

    // 2. Filter by cuisine
    if (lowerMessage.includes("north indian")) {
      filteredFoods = filteredFoods.filter(
        food => food.cuisine === "North Indian"
      );
    } else if (lowerMessage.includes("south indian")) {
      filteredFoods = filteredFoods.filter(
        food => food.cuisine === "South Indian"
      );
    } else if (lowerMessage.includes("fast food")) {
      filteredFoods = filteredFoods.filter(
        food => food.cuisine === "Fast Food"
      );
    }

    // 3. Sort by price
    if (
      lowerMessage.includes("cheapest") ||
      lowerMessage.includes("lowest price")
    ) {
      filteredFoods.sort(
        (a, b) => a.price - b.price
      );
    } else if (lowerMessage.includes("highest price")) {
      filteredFoods.sort(
        (a, b) => b.price - a.price
      );
    }

    return filteredFoods;
  }

  // Send message
  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages(previous => [
      ...previous,
      { sender: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      // Step 1: Detect budget
      const budget = getUserBudget(userMessage);

      // Step 2: Get affordable foods from backend
      const affordableFoods = await getFoodsByBudget(budget);

      // Step 3: Filter by mood, cuisine and sorting preference
      const recommendedFoods = filterFoods(
        affordableFoods,
        userMessage
      );

      let reply = "";

      // Step 4: Generate response using actual catalog data
      if (recommendedFoods.length === 0) {
        reply = `Sorry! 😕 We couldn't find matching food options within ₹${budget} in our current catalog. Try another mood, cuisine or increase your budget.`;
      } else {
        reply = `Here are your food recommendations within ₹${budget}! 🍽️\n\n`;

        recommendedFoods.forEach((food, index) => {
          reply += `${index + 1}. ${food.name}\n`;
          reply += `💰 Price: ₹${food.price}\n`;
          reply += `🍴 Cuisine: ${food.cuisine}\n`;
          reply += `😊 Mood: ${food.mood}\n\n`;
        });

        reply += `🎉 All ${recommendedFoods.length} options are within your budget!`;
      }

      setMessages(previous => [
        ...previous,
        { sender: "bot", text: reply }
      ]);

    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages(previous => [
        ...previous,
        {
          sender: "bot",
          text: "Oops! 😕 I couldn't connect to SmartBite. Please check that the backend server is running."
        }
      ]);

    } finally {
      setLoading(false);
    }
  }

  // Send message when Enter is pressed
  function handleKeyPress(event) {
    if (event.key === "Enter") {
      sendMessage();
    }
  }

  return (
    <div className="chatbot-container">

      {isOpen && (
        <div className="chatbot-window">

          {/* Chatbot Header */}
          <div className="chatbot-header">
            <div>
              <h3>SmartBite AI 🤖</h3>
              <span>● Online</span>
            </div>

            <button onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>

          {/* Chat Messages */}
          <div className="chatbot-messages">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.sender}`}
                style={{ whiteSpace: "pre-line" }}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="chat-message bot">
                Finding affordable food... 🔍
              </div>
            )}

          </div>

          {/* Chat Input */}
          <div className="chatbot-input">

            <input
              type="text"
              placeholder="Ask me about food or budget..."
              value={message}
              onChange={event => setMessage(event.target.value)}
              onKeyDown={handleKeyPress}
              disabled={loading}
            />

            <button
              onClick={sendMessage}
              disabled={loading || !message.trim()}
            >
              {loading ? "..." : "Send"}
            </button>

          </div>

        </div>
      )}

      {/* Floating Chatbot Button */}
      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "✕" : "💬"}
      </button>

    </div>
  );
}

export default Chatbot;
