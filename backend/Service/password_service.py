import hashlib
import secrets
import string
from datetime import datetime, timedelta
from typing import Optional, Dict, Any
from .db_connection import run_sql

class PasswordService:
    
    @staticmethod
    def hash_password(password: str) -> str:
        """Hash password using MD5"""
        return hashlib.md5(password.encode()).hexdigest()
    
    @staticmethod
    def generate_reset_token() -> str:
        """Generate a secure random token for password reset"""
        alphabet = string.ascii_letters + string.digits
        return ''.join(secrets.choice(alphabet) for _ in range(32))
    
    @staticmethod
    def find_user_by_email(email: str) -> Optional[Dict[str, Any]]:
        """Find user by email address"""
        try:
            # Query to find user by email
            query = f"SELECT id, email, username FROM users WHERE email = '{email}'"
            result = run_sql(query)
            
            if result and len(result) > 0:
                return result[0]
            return None
            
        except Exception as e:
            print(f"Error finding user by email: {e}")
            return None
    
    @staticmethod
    def find_user_by_id(user_id: str) -> Optional[Dict[str, Any]]:
        """Find user by user ID"""
        try:
            # Query to find user by ID (support both string and int ID)
            query = f"SELECT id, email, username FROM users WHERE id = '{user_id}' OR username = '{user_id}'"
            result = run_sql(query)
            
            if result and len(result) > 0:
                return result[0]
            return None
            
        except Exception as e:
            print(f"Error finding user by ID: {e}")
            return None
    
    @staticmethod
    def find_user_by_email_or_id(identifier: str) -> Optional[Dict[str, Any]]:
        """Find user by email or user ID"""
        try:
            # First try to find by email (if contains @)
            if '@' in identifier:
                return PasswordService.find_user_by_email(identifier)
            else:
                # Try to find by user ID/username
                return PasswordService.find_user_by_id(identifier)
                
        except Exception as e:
            print(f"Error finding user by email or ID: {e}")
            return None
    
    @staticmethod
    def create_password_reset_request(user_id: int, email: str) -> Optional[str]:
        """Create a password reset request and return reset token"""
        try:
            # Generate reset token
            reset_token = PasswordService.generate_reset_token()
            expires_at = datetime.now() + timedelta(hours=24)  # Token expires in 24 hours
            
            # Insert reset request into database
            query = f"""
                INSERT INTO password_reset_requests (user_id, email, reset_token, expires_at, created_at, used)
                VALUES ({user_id}, '{email}', '{reset_token}', '{expires_at}', '{datetime.now()}', false)
            """
            
            run_sql(query)
            return reset_token
            
        except Exception as e:
            print(f"Error creating password reset request: {e}")
            return None
    
    @staticmethod
    def validate_reset_token(reset_token: str) -> Optional[Dict[str, Any]]:
        """Validate reset token and return reset request info"""
        try:
            # Query to find valid reset token
            query = f"""
                SELECT prr.id, prr.user_id, prr.email, prr.expires_at, prr.used, u.username
                FROM password_reset_requests prr
                JOIN users u ON prr.user_id = u.id
                WHERE prr.reset_token = '{reset_token}' 
                AND prr.used = false 
                AND prr.expires_at > '{datetime.now()}'
            """
            
            result = run_sql(query)
            
            if result and len(result) > 0:
                return result[0]
            return None
            
        except Exception as e:
            print(f"Error validating reset token: {e}")
            return None
    
    @staticmethod
    def reset_password(reset_token: str, new_password: str) -> bool:
        """Reset user password using valid reset token"""
        try:
            # Validate token first
            reset_request = PasswordService.validate_reset_token(reset_token)
            
            if not reset_request:
                return False
            
            # Hash new password
            hashed_password = PasswordService.hash_password(new_password)
            
            # Update user password
            update_password_query = f"""
                UPDATE users 
                SET password = '{hashed_password}', updated_at = '{datetime.now()}'
                WHERE id = {reset_request['user_id']}
            """
            
            run_sql(update_password_query)
            
            # Mark reset request as used
            mark_used_query = f"""
                UPDATE password_reset_requests 
                SET used = true, used_at = '{datetime.now()}'
                WHERE id = {reset_request['id']}
            """
            
            run_sql(mark_used_query)
            
            return True
            
        except Exception as e:
            print(f"Error resetting password: {e}")
            return False
    
    @staticmethod
    def cleanup_expired_tokens():
        """Clean up expired reset tokens"""
        try:
            query = f"""
                DELETE FROM password_reset_requests 
                WHERE expires_at < '{datetime.now()}' OR used = true
            """
            
            run_sql(query)
            return True
            
        except Exception as e:
            print(f"Error cleaning up expired tokens: {e}")
            return False