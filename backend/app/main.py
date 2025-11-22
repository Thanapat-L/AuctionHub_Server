# backend/app/main.py

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
import sys

# ---------------------------
# Ensure app/ folder is in path
# ---------------------------
BASE_DIR = Path(__file__).resolve().parent
sys.path.append(str(BASE_DIR))

# ---------------------------
# Import Routers
# ---------------------------
from app.Controller.loginAccount.LoginAccountController import router as user_router
from app.Controller.Bidding.BiddingController import router as bidding_router
from app.Controller.Product.ProductController import router as product_router

from app.Service.db_connection import run_sql

# ---------------------------
# Create FastAPI App
# ---------------------------
app = FastAPI(title="AuctionHub API", version="1.0.0")

# ---------------------------
# Correct CORS Policy
# Frontend = http://localhost:5173
# ---------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "*",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------
# Include Routers
# ---------------------------
app.include_router(user_router, prefix="/api/users")
app.include_router(bidding_router)   # /bids/**
app.include_router(product_router)   # /products/**

# ---------------------------
# Default Routes
# ---------------------------
@app.get("/")
def root():
    return {"message": "AuctionHub API is running!"}

@app.post("/query")
def query(sql_request):
    try:
        rows = run_sql(sql_request.sql)
        return {"rows": rows}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/test-db")
def test_db():
    try:
        sql = "SELECT user_email, password FROM users LIMIT 1"
        rows = run_sql(sql)
        return {"success": True, "data": rows}
    except Exception as e:
        return {"error": str(e)}
