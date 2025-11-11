"""
Test script for Password Management API
ทดสอบการทำงานของ API สำหรับ reset และ forget password

Usage:
1. Run the FastAPI server first
2. Update TEST_EMAIL with a valid email from your database
3. Run this script: python test_password_management.py
"""

import requests
import json

# Configuration
BASE_URL = "http://localhost:8000"
TEST_EMAIL = "test@example.com"  # เปลี่ยนเป็น email ที่มีในฐานข้อมูล
NEW_PASSWORD = "newPassword123"

def test_forgot_password():
    """Test 1: Request password reset token"""
    print("\n=== Test 1: Forgot Password ===")
    url = f"{BASE_URL}/api/users/password/forgot"
    payload = {
        "email": TEST_EMAIL
    }
    
    print(f"POST {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {json.dumps(data, indent=2)}")
            return data.get('reset_token')
        else:
            print(f"Error: {response.text}")
            return None
    except Exception as e:
        print(f"Request failed: {e}")
        return None

def test_reset_password(token):
    """Test 2: Reset password with token"""
    print("\n=== Test 2: Reset Password ===")
    url = f"{BASE_URL}/api/users/password/reset"
    payload = {
        "token": token,
        "new_password": NEW_PASSWORD
    }
    
    print(f"POST {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {json.dumps(data, indent=2)}")
            return True
        else:
            print(f"Error: {response.text}")
            return False
    except Exception as e:
        print(f"Request failed: {e}")
        return False

def test_expired_token():
    """Test 3: Try to use expired/invalid token"""
    print("\n=== Test 3: Invalid Token ===")
    url = f"{BASE_URL}/api/users/password/reset"
    payload = {
        "token": "invalid-token-12345",
        "new_password": "somePassword"
    }
    
    print(f"POST {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Request failed: {e}")

def main():
    print("="*50)
    print("Password Management API Test Suite")
    print("="*50)
    
    # Test 1: Request reset token
    reset_token = test_forgot_password()
    
    if not reset_token:
        print("\n❌ Failed to get reset token. Make sure:")
        print(f"   1. Server is running at {BASE_URL}")
        print(f"   2. Email '{TEST_EMAIL}' exists in database")
        print(f"   3. Database has reset_token and reset_token_expiry columns")
        return
    
    print(f"\n✅ Successfully got reset token: {reset_token}")
    
    # Test 2: Reset password
    success = test_reset_password(reset_token)
    
    if success:
        print(f"\n✅ Password successfully changed to: {NEW_PASSWORD}")
    else:
        print("\n❌ Failed to reset password")
    
    # Test 3: Try invalid token
    test_expired_token()
    
    print("\n" + "="*50)
    print("Test Suite Complete")
    print("="*50)

if __name__ == "__main__":
    main()
