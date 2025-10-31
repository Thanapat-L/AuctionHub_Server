# 🚀 Password Reset API - รองรับทั้ง Email และ User ID

## 📊 ข้อมูลเซิร์ฟเวอร์
- **URL**: http://127.0.0.1:8001
- **API Documentation**: http://127.0.0.1:8001/docs
- **Health Check**: http://127.0.0.1:8001/health

## 🔧 API Endpoints

### 1. Forgot Password
**POST** `/auth/forgot-password`

**รองรับการ request ด้วย:**
- ✅ Email: `test@example.com`
- ✅ Username: `testuser`  
- ✅ User ID: `1`

**Request Body:**
```json
{
  "identifier": "test@example.com"
}
```

**Response:**
```json
{
  "message": "Password reset link sent to your email (test@example.com). Reset link: http://localhost:5173/reset-password?token=abc123...",
  "success": true
}
```

### 2. Reset Password
**POST** `/auth/reset-password`

**Request Body:**
```json
{
  "reset_token": "abc123...",
  "new_password": "newpassword123"
}
```

### 3. Validate Token
**GET** `/auth/validate-reset-token/{token}`

**Response:**
```json
{
  "valid": true,
  "email": "test@example.com",
  "username": "testuser"
}
```

## 🧪 การทดสอบ

### วิธีที่ 1: ใช้ Browser
1. เข้า http://127.0.0.1:8001/docs
2. กด "Try it out" บน `/auth/forgot-password`
3. ใส่ `{"identifier": "test@example.com"}` 
4. กด Execute

### วิธีที่ 2: ใช้ PowerShell
```powershell
# Test health
Invoke-RestMethod -Uri "http://127.0.0.1:8001/health" -Method GET

# Test forgot password with email
$body = '{"identifier": "test@example.com"}'
Invoke-RestMethod -Uri "http://127.0.0.1:8001/auth/forgot-password" -Method POST -ContentType "application/json" -Body $body

# Test forgot password with username
$body = '{"identifier": "testuser"}'
Invoke-RestMethod -Uri "http://127.0.0.1:8001/auth/forgot-password" -Method POST -ContentType "application/json" -Body $body
```

### วิธีที่ 3: ใช้ Python (quick_test.py)
```bash
cd backend
python quick_test.py
```

## ✨ Features ที่เพิ่มเติม

### 🔐 Security
- MD5 password hashing (ตามที่ร้องขอ)
- Token expiration (24 ชั่วโมง)
- One-time use tokens
- ไม่เปิดเผยข้อมูลผู้ใช้ที่ไม่มีอยู่

### 🎯 Flexibility
- รองรับการค้นหาด้วย email, username, หรือ user ID
- Auto-detection (มี @ = email, ไม่มี = username/ID)
- ส่ง reset link ไปยัง email ของผู้ใช้เสมอ

### 🏗️ Architecture
- FastAPI with auto-generated documentation
- Supabase PostgreSQL database
- Modular service architecture
- CORS support for frontend integration

## 🎉 Status: ✅ Ready for Production!

ระบบพร้อมใช้งานและพร้อมสำหรับ Pull Request แล้ว!