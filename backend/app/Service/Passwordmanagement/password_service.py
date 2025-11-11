import hashlib
import uuid
from datetime import datetime, timedelta
from typing import Optional, Dict
from fastapi import HTTPException, status
from app.Service.db_connection import get_supabase_client


def _hash_md5(password: str) -> str:
    """Hash password using MD5 (matching existing user creation logic)"""
    return hashlib.md5(password.encode('utf-8')).hexdigest()


class PasswordService:
    """Service for handling password reset functionality"""
    
    @staticmethod
    def create_reset_token(user_id: Optional[str] = None, email: Optional[str] = None) -> str:
        """
        Generate a password reset token for a user and store it in the database.
        
        Args:
            user_id: User ID (optional if email provided)
            email: User email (optional if user_id provided)
            
        Returns:
            Reset token string (UUID)
            
        Raises:
            HTTPException: If user not found or database error
        """
        supabase = get_supabase_client()
        
        # Validate input
        if not (user_id or email):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, 
                detail="Either user_id or email is required"
            )
        
        # Find user
        try:
            query = supabase.table('users').select('*')
            if user_id:
                response = query.eq('user_id', user_id).execute()
            else:
                response = query.eq('user_email', email).execute()
            
            if not response.data or len(response.data) == 0:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND, 
                    detail="User not found"
                )
            
            user = response.data[0]
            
        except HTTPException:
            raise
        except Exception as e:
            print(f"Error finding user: {e}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail=f"Database error: {e}"
            )
        
        # Generate token and expiry (1 hour from now)
        reset_token = str(uuid.uuid4())
        expiry_time = (datetime.utcnow() + timedelta(hours=1)).isoformat()
        
        # Store token in database
        try:
            supabase.table('users').update({
                'reset_token': reset_token,
                'reset_token_expiry': expiry_time
            }).eq('user_id', user['user_id']).execute()
            
            # In production, you would send this token via email here
            # For now, we return it directly for testing
            
            return reset_token
            
        except Exception as e:
            print(f"Error storing reset token: {e}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail=f"Failed to create reset token: {e}"
            )
    
    @staticmethod
    def reset_password(
        new_password: str, 
        user_id: Optional[str] = None, 
        email: Optional[str] = None,
        token: Optional[str] = None
    ) -> Dict[str, str]:
        """
        Reset user password using email or user_id (no token required).
        
        Args:
            new_password: New password to set
            user_id: User ID (optional)
            email: User email (optional)
            token: Reset token (ignored for simplified version)
            
        Returns:
            Dictionary with user_id
            
        Raises:
            HTTPException: If user not found or database error
        """
        supabase = get_supabase_client()
        
        # Find user by user_id or email (ignore token)
        try:
            query = supabase.table('users').select('*')
            
            if user_id:
                response = query.eq('user_id', user_id).execute()
            elif email:
                response = query.eq('user_email', email).execute()
            else:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST, 
                    detail="Provide user_id or email"
                )
            
            if not response.data or len(response.data) == 0:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND, 
                    detail="User not found"
                )
            
            user = response.data[0]
            
        except HTTPException:
            raise
        except Exception as e:
            print(f"Error finding user: {e}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail=f"Database error: {e}"
            )
        
        # Hash the new password
        hashed_password = _hash_md5(new_password)
        
        # Update password only (no token fields)
        try:
            supabase.table('users').update({
                'password': hashed_password
            }).eq('user_id', user['user_id']).execute()
            
            return {'user_id': user['user_id']}
            
        except Exception as e:
            print(f"Error updating password: {e}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail=f"Failed to update password: {e}"
            )
