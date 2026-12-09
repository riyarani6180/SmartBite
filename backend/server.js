
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Food database
const foods = [
  { id: 1, name: "Paneer Tikka", cuisine: "North Indian", mood: "Spicy", price: 149 },
  { id: 2, name: "Veg Biryani", cuisine: "North Indian", mood: "Comfort Food", price: 179 },
  { id: 3, name: "Masala Dosa", cuisine: "South Indian", mood: "Comfort Food", price: 99 },
  { id: 4, name: "Fresh Salad Bowl", cuisine: "Healthy", mood: "Healthy", price: 159 },
  { id: 5, name: "Chocolate Cake", cuisine: "Desserts", mood: "Sweet", price: 89 },
  { id: 6, name: "Veg Sandwich", cuisine: "Fast Food", mood: "Healthy", price: 69 },
  { id: 7, name: "Idli Sambar", cuisine: "South Indian", mood: "Comfort Food", price: 59 },
  { id: 8, name: "Poha", cuisine: "Indian", mood: "Healthy", price: 40 },
  { id: 9, name: "Veg Momos", cuisine: "Fast Food", mood: "Spicy", price: 79 },
  { id: 10, name: "Aloo Paratha", cuisine: "North Indian", mood: "Comfort Food", price: 75 }
];

// Homepage route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to SmartBite Backend! 🍽️",
    status: "Server is running successfully"
  });
});

// Get all foods
app.get("/api/foods", (req, res) => {
  res.json({
    success: true,
    count: foods.length,
    foods
  });
});

// Get foods within a budget
app.get("/api/foods/budget/:amount", (req, res) => {
  const budget = Number(req.params.amount);

  if (!Number.isFinite(budget) || budget < 0) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid budget."
    });
  }

  const affordableFoods = foods.filter(
    (food) => food.price <= budget
  );

  res.json({
    success: true,
    budget,
    count: affordableFoods.length,
    foods: affordableFoods
  });
});

// SmartBite AI Chat API using Ollama
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message."
      });
    }

    const response = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "qwen2.5:1.5b",
        messages: [
          {
            role: "system",
            content: `You are SmartBite AI, a friendly Indian food and budget assistant.

Your responsibilities:
1. Help students discover affordable food.
2. Understand food cravings and moods.
3. Help manage food budgets.

STRICT RULES:
- Use only the food catalog and prices provided in the user's message.
- Never invent food items or prices.
- Never recommend food above the user's stated budget.
- Do not add multiple separate meals together unless requested.
- Use Indian Rupees (₹) only.
- If no suitable food is available, say so honestly.
- Do not claim to access live Swiggy prices.
- Keep answers friendly, simple and concise.`
          },
          {
            role: "user",
            content: message
          }
        ],
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`Ollama returned status ${response.status}`);
    }

    const data = await response.json();

    res.json({
      success: true,
      reply: data.message.content
    });

  } catch (error) {
    console.error("Ollama API Error:", error);

    res.status(500).json({
      success: false,
      message: "SmartBite AI could not respond. Please check Ollama."
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SmartBite server running on port ${PORT}`);
});
