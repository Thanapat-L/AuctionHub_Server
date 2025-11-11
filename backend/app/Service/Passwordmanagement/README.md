# Password Management Feature - Backend

## Overview
ระบบจัดการรหัสผ่านสำหรับ AuctionHub ที่รองรับการลืมรหัสผ่านและการรีเซ็ตรหัสผ่าน

## Features Implemented
1. **Forget Password** - สร้าง reset token สำหรับผู้ใช้
2. **Reset Password** - รีเซ็ตรหัสผ่านด้วย token ที่ได้รับ

## API Endpoints

### 1. Forgot Password
**POST** `/api/users/password/forgot`

สร้าง reset token สำหรับผู้ใช้ที่ลืมรหัสผ่าน

**Request Body:**
```json
{
  "email": "user@example.com"
}
```
หรือ
```json
{
  "user_id": "uuid-here"
}
```

**Response:**
```json
{
  "message": "Reset token created",
  "reset_token": "uuid-token-here"
}
```

**Note:** ใน production จริง token จะถูกส่งไปทาง email แทนที่จะ return ใน response

### 2. Reset Password
**POST** `/api/users/password/reset`

รีเซ็ตรหัสผ่านด้วย token ที่ได้จาก forgot password endpoint

**Request Body:**
```json
{
  "token": "uuid-token-from-forgot-endpoint",
  "new_password": "newSecurePassword123"
}
```

**Response:**
```json
{
  "message": "Password updated successfully",
  "user_id": "uuid-here"
}
```

## Database Schema

ต้องเพิ่ม columns ใหม่ในตาราง `users`:

```sql
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS reset_token TEXT;

ALTER TABLE users 
ADD COLUMN IF NOT EXISTS reset_token_expiry TEXT;
```

ดู migration file: `backend/app/Service/Passwordmanagement/migration_add_reset_token.sql`

## Security Features

1. **Token Expiry**: Reset token หมดอายุภายใน 1 ชั่วโมง
2. **One-time Use**: Token จะถูกลบหลังจากใช้งานสำเร็จ
3. **MD5 Hashing**: รหัสผ่านถูก hash ด้วย MD5 (ตามระบบเดิม)

## Testing

### Manual Testing with curl

1. **Request reset token:**
```bash
curl -X POST http://localhost:8000/api/users/password/forgot \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\"}"
```

2. **Reset password with token:**
```bash
curl -X POST http://localhost:8000/api/users/password/reset \
  -H "Content-Type: application/json" \
  -d "{\"token\":\"token-from-step-1\",\"new_password\":\"newPassword123\"}"
```

### Testing Flow
1. เรียก `/forgot` endpoint พร้อม email ของผู้ใช้
2. รับ `reset_token` จาก response
3. เรียก `/reset` endpoint พร้อม token และรหัสผ่านใหม่
4. ทดสอบ login ด้วยรหัสผ่านใหม่

## Error Handling

- **400 Bad Request**: Missing required fields, token expired
- **404 Not Found**: User not found, invalid token
- **500 Internal Server Error**: Database errors

## Files Modified/Created

### Created:
- `backend/app/Service/Passwordmanagement/password_service.py` - Service logic
- `backend/app/Service/Passwordmanagement/migration_add_reset_token.sql` - Database migration
- `backend/app/Service/Passwordmanagement/README.md` - This file

### Modified:
- `backend/app/Model/User.py` - Added ForgetPasswordRequest and ResetPasswordRequest models
- `backend/app/Controller/Passwordmanagement/ResetPasswordController.py` - Updated to pass token parameter

### Existing (No changes needed):
- `backend/app/Controller/Passwordmanagement/ForgetPasswordController.py` - Already configured correctly

## Future Improvements

1. **Email Integration**: ส่ง reset link ทาง email แทนการ return token
2. **Rate Limiting**: จำกัดจำนวนครั้งที่ขอ reset token
3. **Stronger Hashing**: พิจารณาใช้ bcrypt แทน MD5
4. **Audit Log**: บันทึก password reset attempts
