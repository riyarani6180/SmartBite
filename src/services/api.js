
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json"
  }
});

// Fetch all food items
export const getFoods = async () => {
  try {
    const response = await API.get("/foods");
    return response.data.foods;
  } catch (error) {
    console.error("Error fetching foods:", error);
    throw error;
  }
};

// Fetch food items within a specified budget
export const getFoodsByBudget = async (amount) => {
  try {
    const response = await API.get(`/foods/budget/${amount}`);
    return response.data.foods;
  } catch (error) {
    console.error("Error fetching budget-friendly foods:", error);
    throw error;
  }
};

// Send message to SmartBite AI
export const sendChatMessage = async (message) => {
  try {
    const response = await API.post("/chat", {
      message
    });

    return response.data;
  } catch (error) {
    console.error("Error communicating with SmartBite AI:", error);
    throw error;
  }
};

export default API;
