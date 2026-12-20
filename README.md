# 🍽️ SmartBite – AI-Powered Food Companion

**Eat what you love. Spend what you plan.**

SmartBite is an AI-powered food companion designed especially for college students and budget-conscious individuals. It helps users make smarter food choices, manage their weekly food expenses, discover food recommendations, and stay within their planned budget.

Instead of worrying about what to eat and how much to spend, SmartBite combines food discovery, budget planning, and intelligent recommendations in one platform.

---

## 🚀 Key Features

### 1. Weekly Food Budget Planner
- Set and update your weekly food budget.
- Add and manage daily food expenses.
- Track total spending and remaining balance.
- View spending progress through visual indicators.
- Maintain expense information using browser local storage.

### 2. AI-Powered Food Recommendations
- Get personalised food recommendations.
- Discover food options based on your preferences.
- Explore food options according to your available budget.
- Receive recommendations through the ML backend.

### 3. Food Discovery
- Explore different food options.
- Discover food based on mood and preferences.
- View food details and prices.

### 4. True Cost Analysis
- Understand the estimated final cost of a food purchase.
- Identify additional charges beyond the listed food price.
- Make more informed spending decisions.

### 5. Smart Dashboard
- View your weekly food budget.
- Monitor total expenses and remaining balance.
- Track your food spending.
- Access food recommendations from one dashboard.

### 6. AI Food Assistant
- Interact with the food assistant.
- Get help with food-related decisions.
- Explore food choices through conversational interaction.

---

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Frontend API Integration | Axios |
| ML Backend | Python, FastAPI |
| Machine Learning | Python, Scikit-learn |
| NLP | TF-IDF and text processing |
| Backend | Node.js, Express.js |
| AI Assistant | Ollama |
| Data Storage | Browser Local Storage |
| API Testing | Swagger UI, FastAPI Docs |
| Version Control | Git and GitHub |

---

## 📁 Project Structure

```text
SmartBite/
│
├── backend/
│   ├── server.js
│   └── package.json
│
├── ml_backend/
│   ├── main.py
│   ├── requirements.txt
│   └── [ML modules and model files]
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── BudgetPlanner.jsx
│   │   ├── FoodDiscover.jsx
│   │   └── GroupFeast.jsx
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── README.md
└── .gitignore
```

*Note: This is a high-level structure. Keep the actual folder and file names in your repository if they differ.*

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Python 3.10+
- Git
- VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/riyarani6180/SmartBite.git
cd SmartBite
```

### Step 2: Install Frontend Dependencies

```bash
npm install
```

### Step 3: Start the Frontend

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

### Step 4: Set Up the ML Backend

Open another terminal:

```bash
cd ml_backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload --port 8000
```

Access the API documentation:

```text
http://127.0.0.1:8000/docs
```

### Step 5: Start the Express Backend

Open another terminal:

```bash
cd backend
npm install
```

Start the server using the start script configured in `package.json`:

```bash
npm start
```

---

## 🔗 API Endpoints

The FastAPI ML backend provides endpoints including:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/health` | Check backend health |
| GET | `/foods` | Retrieve food information |
| GET | `/foods/budget/{amount}` | Find food options within a budget |
| POST | `/recommend` | Generate food recommendations |

Explore and test the available endpoints using FastAPI Swagger documentation:

`http://127.0.0.1:8000/docs`

---

## 💡 Why SmartBite?

College students often face challenges such as:

- Managing limited food budgets.
- Deciding what to eat every day.
- Understanding the actual cost of food orders.
- Finding suitable food within their budget.
- Keeping track of weekly food expenses.

SmartBite aims to solve these problems by bringing food discovery, expense tracking, and intelligent recommendations together.

---

## 🔮 Future Enhancements

- Integration with real-time food delivery platforms.
- Live food prices and restaurant availability.
- More advanced personalised recommendation models.
- Nutrition-based food recommendations.
- Location-aware food discovery.
- Improved expense analytics and visual reports.
- Secure user authentication and cloud-based data synchronisation.

---

## 👩‍💻 Team

**SmartBite** is developed as a collaborative project by a two-member team.

- Frontend development and application interface.
- Machine learning, NLP, backend integration, and intelligent food recommendation features.

---

## 🌐 GitHub Repository

[https://github.com/riyarani6180/SmartBite](https://github.com/riyarani6180/SmartBite)

---

## ❤️ Project Vision

SmartBite believes that eating well and managing money should go hand in hand.

**Eat what you love. Spend what you plan.**
