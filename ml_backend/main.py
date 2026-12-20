
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

import pandas as pd

from services.recommendation import recommend_food
from services.budget import analyze_budget
from services.truecost import calculate_truecost
from services.group_matcher import match_group_budget
from services.nlp_processor import process_food_query


# Create FastAPI application
app = FastAPI(
    title="SmartBite ML Backend",
    description="AI-powered food recommendation, budget management, TrueCost, group matching and NLP food assistant API",
    version="1.3.0"
)


# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Load food dataset
food_data = pd.read_csv("data/food_dataset.csv")


# Request format for recommendations
class RecommendationRequest(BaseModel):
    preferences: str
    budget: float
    diet_type: Optional[str] = None
    top_n: int = 5


# Request format for budget analysis
class BudgetRequest(BaseModel):
    weekly_budget: float
    amount_spent: float
    days_remaining: int


# Request format for TrueCost calculation
class TrueCostRequest(BaseModel):
    food_price: float
    packaging_fee: float = 0
    platform_fee: float = 0
    delivery_fee: float = 0
    tax: float = 0
    discount: float = 0


# Request format for group budget matching
class GroupBudgetRequest(BaseModel):
    budgets: list[float]
    food_price: float


# Request format for NLP chatbot
class ChatRequest(BaseModel):
    message: str


# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to SmartBite ML Backend",
        "status": "running"
    }


# Health check
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "SmartBite ML Backend"
    }


# Get all available food items
@app.get("/foods")
def get_foods():
    return food_data.to_dict(orient="records")


# Get food items within a budget
@app.get("/foods/budget/{amount}")
def get_food_by_budget(amount: float):

    if amount < 0:
        raise HTTPException(
            status_code=400,
            detail="Budget cannot be negative"
        )

    results = food_data[
        food_data["price"] <= amount
    ]

    return results.to_dict(orient="records")


# AI food recommendation endpoint
@app.post("/recommend")
def get_recommendations(request: RecommendationRequest):

    if request.budget < 0:
        raise HTTPException(
            status_code=400,
            detail="Budget cannot be negative"
        )

    if not request.preferences.strip():
        raise HTTPException(
            status_code=400,
            detail="Please enter food preferences"
        )

    if request.top_n < 1 or request.top_n > 30:
        raise HTTPException(
            status_code=400,
            detail="top_n must be between 1 and 30"
        )

    recommendations = recommend_food(
        preferences=request.preferences,
        budget=request.budget,
        diet_type=request.diet_type,
        top_n=request.top_n
    )

    return {
        "success": True,
        "total_recommendations": len(recommendations),
        "recommendations": recommendations
    }


# Weekly budget analysis endpoint
@app.post("/budget/analyze")
def budget_analysis(request: BudgetRequest):

    if request.weekly_budget <= 0:
        raise HTTPException(
            status_code=400,
            detail="Weekly budget must be greater than zero"
        )

    if request.amount_spent < 0:
        raise HTTPException(
            status_code=400,
            detail="Amount spent cannot be negative"
        )

    if request.days_remaining < 0 or request.days_remaining > 7:
        raise HTTPException(
            status_code=400,
            detail="Days remaining must be between 0 and 7"
        )

    result = analyze_budget(
        weekly_budget=request.weekly_budget,
        amount_spent=request.amount_spent,
        days_remaining=request.days_remaining
    )

    return {
        "success": True,
        "budget_analysis": result
    }


# TrueCost calculation endpoint
@app.post("/truecost/calculate")
def truecost_analysis(request: TrueCostRequest):

    if request.food_price <= 0:
        raise HTTPException(
            status_code=400,
            detail="Food price must be greater than zero"
        )

    charges = [
        request.packaging_fee,
        request.platform_fee,
        request.delivery_fee,
        request.tax,
        request.discount
    ]

    if any(charge < 0 for charge in charges):
        raise HTTPException(
            status_code=400,
            detail="Fees, tax and discount cannot be negative"
        )

    result = calculate_truecost(
        food_price=request.food_price,
        packaging_fee=request.packaging_fee,
        platform_fee=request.platform_fee,
        delivery_fee=request.delivery_fee,
        tax=request.tax,
        discount=request.discount
    )

    return {
        "success": True,
        "truecost_analysis": result
    }


# Group Budget Matcher endpoint
@app.post("/group/match")
def group_budget_matching(request: GroupBudgetRequest):

    try:
        result = match_group_budget(
            budgets=request.budgets,
            food_price=request.food_price
        )

        return {
            "success": True,
            "group_analysis": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


# NLP-powered Smart Food Assistant
@app.post("/chat")
def smartbite_chat(request: ChatRequest):

    try:
        # Understand user's natural-language message
        parsed_query = process_food_query(request.message)

        # Generate personalised food recommendations
        recommendations = recommend_food(
            preferences=parsed_query["preferences"],
            budget=parsed_query["budget"],
            diet_type=parsed_query["diet_type"],
            top_n=5
        )

        return {
            "success": True,
            "message": "Here are your personalised food recommendations!",
            "understood_query": parsed_query,
            "total_recommendations": len(recommendations),
            "recommendations": recommendations
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
