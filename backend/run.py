#!/usr/bin/env python3
"""
FastAPI Server Runner for AuctionHub Password Reset API
"""

import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from Service.db_connection import run_sql

# Create FastAPI app
app = FastAPI(title="AuctionHub API", version="1.0.0", description="AuctionHub Password Reset API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Basic endpoints
@app.get("/")
def root():
    return {"message": "AuctionHub Password Reset API is running!", "status": "OK"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "password-reset-api"}

class SQLRequest(BaseModel):
    sql: str

@app.post("/query")
def query(sql_request: SQLRequest):
    """Execute SQL query - for testing purposes"""
    try:
        print("Received SQL query:", sql_request.sql) 
        rows = run_sql(sql_request.sql)
        return {"rows": rows}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Load auth routes
try:
    from routes.auth_routes import router as auth_router
    app.include_router(auth_router)
    print("✅ Auth routes loaded successfully")
except ImportError as e:
    print(f"⚠️ Warning: Could not load auth routes: {e}")

if __name__ == "__main__":
    print("🚀 Starting AuctionHub Password Reset API Server...")
    print("📖 API Documentation: http://127.0.0.1:8000/docs")
    print("🏥 Health Check: http://127.0.0.1:8000/health")
    
    uvicorn.run(
        "run:app",
        host="127.0.0.1",
        port=8000,
        reload=True,
        log_level="info"
    )