### Model/CreateAccount/CreateAccountModel.py

import hashlib
import uuid # For generating a random user_id
from Service.db_connection import get_supabase_client
from datetime import datetime, timezone

# Get the Supabase client instance
supabase = get_supabase_client()

def hash_md5(password: str) -> str:
    """Hashes a string using MD5 and returns the hexadecimal digest."""
    return hashlib.md5(password.encode('utf-8')).hexdigest()

def create_new_user(username: str, email: str, password: str) -> dict:
    """
    Inserts a new user record into the 'users' table in Supabase.
    Generates a UUID for user_id and hashes the password with MD5.
    """
    # 1. Check if user already exists (by email)
    existing_user_response = supabase.table('users').select('user_id').eq('user_email', email).execute()
    
    if existing_user_response.data:
        return {"status": "error", "message": "User with this email already exists."}

    # 2. Generate a random UUID for the new user
    new_user_id = str(uuid.uuid4())
    
    # 3. Hash the password
    hashed_password = hash_md5(password)

    # 4. Insert the new user
    try:
        # Data structure matching your 'users' table columns:
        data_to_insert = {
            "user_id": new_user_id,         # Generated UUID
            "user_name": username,
            "user_email": email,
            "password": hashed_password,    # Storing the MD5 hash in the 'password' column
            "role_id": 3,                   # Defaulting to a basic user role (3 for 'Buyer')
            "address": None,                # Set as NULL/None as it's not provided in signup
            "created_at": datetime.utcnow().isoformat(),
            "update_at": None,
            "deleted_at": None,
        }

        # Using the postgREST client for insertion
        insert_response = supabase.table('users').insert(data_to_insert).execute()
        
        # In a standard insert where we provide the ID, we check the response data
        if insert_response.data and len(insert_response.data) > 0:
            return {"status": "success", "message": "Account created successfully.", "user_id": new_user_id}
        else:
            # Note: Supabase often returns the inserted row. If it returns an empty list, 
            # the ID you created should still be used unless an explicit error occurred.
            # We'll rely on the status code if we were to check that, but for now:
            return {"status": "error", "message": "Failed to create account (No data returned from insert)."}
        
    except Exception as e:
        print(f"Database error during user creation: {e}")
        # In case of constraint violation (like email uniqueness, which we checked, 
        # or another issue), this provides a general error.
        return {"status": "error", "message": f"Database error: {e}"}
