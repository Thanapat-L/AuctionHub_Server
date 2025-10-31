#!/usr/bin/env python3
"""
Simple FastAPI server for password reset functionality
"""

import os
import sys
import uvicorn
from fastapi import FastAPI, HTTPException, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
import hashlib
import secrets
import string
from datetime import datetime, timedelta

# Add current directory to Python path
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, current_dir)

# Import our services
try:
    from Service.db_connection import run_sql
    DB_AVAILABLE = True
    print("✅ Database connection loaded")
except Exception as e:
    print(f"⚠️ Database connection failed: {e}")
    DB_AVAILABLE = False

# Create FastAPI app
app = FastAPI(title="AuctionHub Password Reset API", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for testing
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class ForgotPasswordRequest(BaseModel):
    identifier: str  # Can be email or user ID

class ResetPasswordRequest(BaseModel):
    reset_token: str
    new_password: str

class APIResponse(BaseModel):
    message: str
    success: bool

# Helper functions
def hash_password(password: str) -> str:
    """Hash password using MD5"""
    return hashlib.md5(password.encode()).hexdigest()

def generate_reset_token() -> str:
    """Generate a secure random token"""
    alphabet = string.ascii_letters + string.digits
    return ''.join(secrets.choice(alphabet) for _ in range(32))

def find_user_by_email_or_id(identifier: str):
    """Find user by email or user ID"""
    try:
        # First try to find by email (if contains @)
        if '@' in identifier:
            query = f"SELECT id, email, username FROM users WHERE email = '{identifier}'"
        else:
            # Try to find by user ID/username
            query = f"SELECT id, email, username FROM users WHERE id = '{identifier}' OR username = '{identifier}'"
        
        result = run_sql(query)
        
        if result and len(result) > 0:
            return result[0]
        return None
        
    except Exception as e:
        print(f"Error finding user by email or ID: {e}")
        return None

# API endpoints
@app.get("/")
def root():
    return {
        "message": "AuctionHub Password Reset API is running!",
        "status": "OK",
        "endpoints": ["/docs", "/health", "/auth/forgot-password", "/auth/reset-password"]
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "database": "connected" if DB_AVAILABLE else "disconnected",
        "timestamp": datetime.now().isoformat()
    }

@app.post("/auth/forgot-password", response_model=APIResponse)
async def forgot_password(request: ForgotPasswordRequest):
    """Handle forgot password request with email or user ID"""
    if not DB_AVAILABLE:
        raise HTTPException(status_code=500, detail="Database not available")
    
    try:
        # Find user by email or user ID
        user = find_user_by_email_or_id(request.identifier)
        
        if not user:
            # For security, don't reveal if email/user ID exists
            return APIResponse(
                message="If your email or user ID is registered, you will receive a password reset link.",
                success=True
            )
        
        # Generate reset token
        reset_token = generate_reset_token()
        expires_at = datetime.now() + timedelta(hours=24)
        
        # Store reset request (always use email from database)
        insert_query = f"""
            INSERT INTO password_reset_requests (user_id, email, reset_token, expires_at, created_at, used)
            VALUES ({user['id']}, '{user['email']}', '{reset_token}', '{expires_at}', '{datetime.now()}', false)
        """
        
        run_sql(insert_query)
        
        # Return success with reset link (in production, send via email)
        reset_link = f"http://localhost:5173/reset-password?token={reset_token}"
        
        return APIResponse(
            message=f"Password reset link sent to your email ({user['email']}). Reset link: {reset_link}",
            success=True
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing request: {str(e)}")

@app.post("/auth/reset-password", response_model=APIResponse)
async def reset_password(request: ResetPasswordRequest):
    """Reset password using token"""
    if not DB_AVAILABLE:
        raise HTTPException(status_code=500, detail="Database not available")
    
    try:
        # Validate password
        if len(request.new_password) < 6:
            raise HTTPException(status_code=400, detail="Password must be at least 6 characters")
        
        # Check token validity
        query = f"""
            SELECT prr.id, prr.user_id, prr.email, prr.expires_at, prr.used
            FROM password_reset_requests prr
            WHERE prr.reset_token = '{request.reset_token}'
            AND prr.used = false
            AND prr.expires_at > '{datetime.now()}'
        """
        
        result = run_sql(query)
        
        if not result or len(result) == 0:
            raise HTTPException(status_code=400, detail="Invalid or expired reset token")
        
        reset_request = result[0]
        
        # Hash new password
        hashed_password = hash_password(request.new_password)
        
        # Update password
        update_query = f"""
            UPDATE users 
            SET password = '{hashed_password}', updated_at = '{datetime.now()}'
            WHERE id = {reset_request['user_id']}
        """
        
        run_sql(update_query)
        
        # Mark token as used
        mark_used_query = f"""
            UPDATE password_reset_requests 
            SET used = true, used_at = '{datetime.now()}'
            WHERE id = {reset_request['id']}
        """
        
        run_sql(mark_used_query)
        
        return APIResponse(
            message="Password reset successfully! You can now login with your new password.",
            success=True
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error resetting password: {str(e)}")

@app.get("/auth/validate-reset-token/{token}")
async def validate_reset_token(token: str):
    """Validate reset token"""
    if not DB_AVAILABLE:
        return {"valid": False, "message": "Database not available"}
    
    try:
        query = f"""
            SELECT prr.user_id, prr.email, u.username
            FROM password_reset_requests prr
            JOIN users u ON prr.user_id = u.id
            WHERE prr.reset_token = '{token}'
            AND prr.used = false
            AND prr.expires_at > '{datetime.now()}'
        """
        
        result = run_sql(query)
        
        if result and len(result) > 0:
            user_info = result[0]
            return {
                "valid": True,
                "email": user_info["email"],
                "username": user_info["username"]
            }
        else:
            return {
                "valid": False,
                "message": "Invalid or expired reset token"
            }
    except Exception as e:
        return {"valid": False, "message": f"Error validating token: {str(e)}"}

if __name__ == "__main__":
    print("🚀 Starting AuctionHub Password Reset API...")
    print("📖 Documentation: http://127.0.0.1:8001/docs")
    print("🏥 Health Check: http://127.0.0.1:8001/health")
    print("🔑 Test User: test@example.com / password123")
    
    uvicorn.run(
        app,
        host="127.0.0.1",
        port=8001,
        log_level="info"
    )