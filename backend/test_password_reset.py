import requests
import json

# API Base URL
BASE_URL = "http://localhost:8000"

def test_forgot_password():
    """Test forgot password endpoint"""
    print("🔍 Testing Forgot Password...")
    
    url = f"{BASE_URL}/auth/forgot-password"
    data = {
        "email": "test@example.com"
    }
    
    response = requests.post(url, json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    if response.status_code == 200:
        print("✅ Forgot Password test PASSED")
        return response.json()
    else:
        print("❌ Forgot Password test FAILED")
        return None

def test_validate_token(token):
    """Test validate reset token endpoint"""
    print(f"\n🔍 Testing Token Validation...")
    
    url = f"{BASE_URL}/auth/validate-reset-token/{token}"
    
    response = requests.get(url)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    if response.status_code == 200:
        print("✅ Token Validation test PASSED")
        return response.json()
    else:
        print("❌ Token Validation test FAILED")
        return None

def test_reset_password(token):
    """Test reset password endpoint"""
    print(f"\n🔍 Testing Password Reset...")
    
    url = f"{BASE_URL}/auth/reset-password"
    data = {
        "reset_token": token,
        "new_password": "newpassword123"
    }
    
    response = requests.post(url, json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    if response.status_code == 200:
        print("✅ Password Reset test PASSED")
        return response.json()
    else:
        print("❌ Password Reset test FAILED")
        return None

def test_invalid_email():
    """Test forgot password with invalid email"""
    print(f"\n🔍 Testing Invalid Email...")
    
    url = f"{BASE_URL}/auth/forgot-password"
    data = {
        "email": "nonexistent@example.com"
    }
    
    response = requests.post(url, json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    if response.status_code == 200:
        print("✅ Invalid Email test PASSED (security: doesn't reveal non-existent email)")
    else:
        print("❌ Invalid Email test FAILED")

def run_all_tests():
    """Run all API tests"""
    print("🚀 Starting Password Reset API Tests...\n")
    
    # Test 1: Forgot Password with valid email
    forgot_response = test_forgot_password()
    
    if forgot_response and forgot_response.get("success"):
        # Extract token from message (in real app, this would be sent via email)
        message = forgot_response.get("message", "")
        if "token=" in message:
            token = message.split("token=")[1]
            print(f"\n📧 Reset Token: {token}")
            
            # Test 2: Validate Token
            validate_response = test_validate_token(token)
            
            # Test 3: Reset Password
            if validate_response and validate_response.get("valid"):
                reset_response = test_reset_password(token)
                
                # Test 4: Try to use token again (should fail)
                print(f"\n🔍 Testing Token Reuse (should fail)...")
                reuse_response = test_reset_password(token)
    
    # Test 5: Invalid Email
    test_invalid_email()
    
    print(f"\n✨ All tests completed!")

if __name__ == "__main__":
    try:
        run_all_tests()
    except requests.exceptions.ConnectionError:
        print("❌ Connection Error: Make sure the server is running on http://localhost:8000")
    except Exception as e:
        print(f"❌ Error: {e}")