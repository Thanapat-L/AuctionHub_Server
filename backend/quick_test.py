#!/usr/bin/env python3
"""
Quick test script for password reset API
"""

import requests
import json

BASE_URL = "http://127.0.0.1:8001"

def test_health():
    """Test health endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"🏥 Health Check: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        return response.status_code == 200
    except Exception as e:
        print(f"❌ Health check failed: {e}")
        return False

def test_forgot_password_email():
    """Test forgot password with email"""
    try:
        data = {"identifier": "test@example.com"}
        response = requests.post(f"{BASE_URL}/auth/forgot-password", json=data)
        print(f"\n📧 Forgot Password (Email): {response.status_code}")
        print(f"Request: {data}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        return response.status_code == 200, response.json()
    except Exception as e:
        print(f"❌ Forgot password (email) failed: {e}")
        return False, None

def test_forgot_password_username():
    """Test forgot password with username"""
    try:
        data = {"identifier": "testuser"}
        response = requests.post(f"{BASE_URL}/auth/forgot-password", json=data)
        print(f"\n👤 Forgot Password (Username): {response.status_code}")
        print(f"Request: {data}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        return response.status_code == 200, response.json()
    except Exception as e:
        print(f"❌ Forgot password (username) failed: {e}")
        return False, None

def test_forgot_password_userid():
    """Test forgot password with user ID"""
    try:
        data = {"identifier": "1"}
        response = requests.post(f"{BASE_URL}/auth/forgot-password", json=data)
        print(f"\n🔢 Forgot Password (User ID): {response.status_code}")
        print(f"Request: {data}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        return response.status_code == 200, response.json()
    except Exception as e:
        print(f"❌ Forgot password (user ID) failed: {e}")
        return False, None

def extract_token(response_data):
    """Extract token from response message"""
    if response_data and response_data.get("success"):
        message = response_data.get("message", "")
        if "token=" in message:
            return message.split("token=")[1]
    return None

def test_validate_token(token):
    """Test token validation"""
    try:
        response = requests.get(f"{BASE_URL}/auth/validate-reset-token/{token}")
        print(f"\n🔍 Validate Token: {response.status_code}")
        print(f"Token: {token[:10]}...")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        return response.status_code == 200, response.json()
    except Exception as e:
        print(f"❌ Token validation failed: {e}")
        return False, None

def test_reset_password(token):
    """Test password reset"""
    try:
        data = {
            "reset_token": token,
            "new_password": "newpassword123"
        }
        response = requests.post(f"{BASE_URL}/auth/reset-password", json=data)
        print(f"\n🔐 Reset Password: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        return response.status_code == 200, response.json()
    except Exception as e:
        print(f"❌ Password reset failed: {e}")
        return False, None

def run_full_test():
    """Run complete password reset flow test"""
    print("🚀 Starting Password Reset API Quick Test")
    print("=" * 50)
    
    # 1. Health check
    if not test_health():
        print("❌ Server not healthy, stopping tests")
        return
    
    # 2. Test forgot password with email
    success, email_response = test_forgot_password_email()
    if success:
        token = extract_token(email_response)
        if token:
            print(f"\n🎫 Extracted Token: {token}")
            
            # 3. Validate token
            valid, token_data = test_validate_token(token)
            
            # 4. Reset password
            if valid:
                reset_success, reset_response = test_reset_password(token)
                
                if reset_success:
                    print("\n✅ Password reset flow completed successfully!")
                else:
                    print("\n❌ Password reset failed")
    
    # 5. Test other identifier types
    test_forgot_password_username()
    test_forgot_password_userid()
    
    print("\n" + "=" * 50)
    print("✨ Test completed!")

if __name__ == "__main__":
    run_full_test()