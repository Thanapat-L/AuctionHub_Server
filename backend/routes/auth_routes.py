from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, EmailStr
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))
from Service.password_service import PasswordService
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os

router = APIRouter(prefix="/auth", tags=["Authentication"])

class ForgotPasswordRequest(BaseModel):
    identifier: str  # Can be email or user ID

class ResetPasswordRequest(BaseModel):
    reset_token: str
    new_password: str

class ForgotPasswordResponse(BaseModel):
    message: str
    success: bool

class ResetPasswordResponse(BaseModel):
    message: str
    success: bool

@router.post("/forgot-password", response_model=ForgotPasswordResponse)
async def forgot_password(request: ForgotPasswordRequest):
    """
    Handle forgot password request - send reset token via email or user ID
    """
    try:
        # Find user by email or user ID
        user = PasswordService.find_user_by_email_or_id(request.identifier)
        
        if not user:
            # For security reasons, don't reveal if email/user ID exists or not
            return ForgotPasswordResponse(
                message="If your email or user ID is registered, you will receive a password reset link.",
                success=True
            )
        
        # Create password reset request
        reset_token = PasswordService.create_password_reset_request(
            user_id=user['id'],
            email=user['email']  # Always use email from database
        )
        
        if not reset_token:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to create password reset request"
            )
        
        # Send reset email (in production, implement actual email sending)
        # For now, we'll just return the token for testing
        reset_link = f"http://localhost:5173/reset-password?token={reset_token}"
        
        # TODO: Implement actual email sending here
        # send_reset_email(user['email'], reset_link)
        
        return ForgotPasswordResponse(
            message=f"Password reset link sent to your email ({user['email']}). Reset link: {reset_link}",
            success=True
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while processing your request: {str(e)}"
        )

@router.post("/reset-password", response_model=ResetPasswordResponse)
async def reset_password(request: ResetPasswordRequest):
    """
    Handle password reset using reset token
    """
    try:
        # Validate new password
        if len(request.new_password) < 6:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Password must be at least 6 characters long"
            )
        
        # Validate reset token
        reset_request = PasswordService.validate_reset_token(request.reset_token)
        
        if not reset_request:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid or expired reset token"
            )
        
        # Reset password
        success = PasswordService.reset_password(
            reset_token=request.reset_token,
            new_password=request.new_password
        )
        
        if not success:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to reset password"
            )
        
        return ResetPasswordResponse(
            message="Password reset successfully. You can now login with your new password.",
            success=True
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while resetting password: {str(e)}"
        )

@router.get("/validate-reset-token/{token}")
async def validate_reset_token(token: str):
    """
    Validate if reset token is still valid
    """
    try:
        reset_request = PasswordService.validate_reset_token(token)
        
        if reset_request:
            return {
                "valid": True,
                "email": reset_request["email"],
                "username": reset_request["username"]
            }
        else:
            return {
                "valid": False,
                "message": "Invalid or expired reset token"
            }
            
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while validating token: {str(e)}"
        )

def send_reset_email(email: str, reset_link: str):
    """
    Send password reset email (implement with your email service)
    """
    # TODO: Implement actual email sending
    # This is a placeholder - you would use services like SendGrid, AWS SES, etc.
    
    subject = "Password Reset Request - AuctionHub"
    body = f"""
    Hello,
    
    You have requested to reset your password for your AuctionHub account.
    
    Please click the following link to reset your password:
    {reset_link}
    
    This link will expire in 24 hours.
    
    If you did not request this password reset, please ignore this email.
    
    Best regards,
    AuctionHub Team
    """
    
    # Placeholder for email sending logic
    print(f"Sending email to {email} with reset link: {reset_link}")