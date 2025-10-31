# Password Reset & Forget Password Backend

This backend implementation provides secure password reset and forgot password functionality for the AuctionHub application.

## Features

- **Forget Password**: Send reset token to user's email
- **Reset Password**: Reset password using valid token
- **MD5 Password Hashing**: Secure password storage
- **Token Validation**: Secure token-based reset system
- **Expiration Handling**: Tokens expire after 24 hours

## API Endpoints

### 1. Forgot Password
```
POST /auth/forgot-password
```

**Request Body:**
```json
{
    "email": "user@example.com"
}
```

**Response:**
```json
{
    "message": "If your email is registered, you will receive a password reset link.",
    "success": true
}
```

### 2. Reset Password
```
POST /auth/reset-password
```

**Request Body:**
```json
{
    "reset_token": "abc123def456...",
    "new_password": "newpassword123"
}
```

**Response:**
```json
{
    "message": "Password reset successfully. You can now login with your new password.",
    "success": true
}
```

### 3. Validate Reset Token
```
GET /auth/validate-reset-token/{token}
```

**Response:**
```json
{
    "valid": true,
    "email": "user@example.com",
    "username": "testuser"
}
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,  -- MD5 hashed
    full_name VARCHAR(100),
    phone VARCHAR(20),
    role VARCHAR(20) DEFAULT 'buyer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true
);
```

### Password Reset Requests Table
```sql
CREATE TABLE password_reset_requests (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    email VARCHAR(100) NOT NULL,
    reset_token VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    used BOOLEAN DEFAULT false,
    used_at TIMESTAMP NULL
);
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   pip install fastapi uvicorn supabase python-multipart email-validator
   ```

2. **Setup Database**
   - Run the SQL commands in `database_setup.sql` on your Supabase database
   
3. **Run the Server**
   ```bash
   cd backend
   uvicorn main:app --reload --port 8000
   ```

4. **Test the API**
   - Visit http://localhost:8000/docs for interactive API documentation
   - Use the test user: email `test@example.com`, password `password123`

## Security Features

- **MD5 Password Hashing**: All passwords are hashed using MD5
- **Secure Token Generation**: 32-character random tokens
- **Token Expiration**: Reset tokens expire after 24 hours
- **Single Use Tokens**: Tokens can only be used once
- **Email Privacy**: Don't reveal if email exists during forgot password

## Testing

Sample test user is created automatically:
- **Email**: `test@example.com`
- **Password**: `password123` (stored as MD5: `482c811da5d5b4bc6d497ffa98491e38`)
- **Username**: `testuser`

## File Structure

```
backend/
├── main.py                    # FastAPI app with auth routes
├── database_setup.sql         # Database schema setup
├── Service/
│   ├── db_connection.py      # Database connection service
│   └── password_service.py   # Password reset service logic
└── routes/
    ├── __init__.py           # Routes package init
    └── auth_routes.py        # Authentication API endpoints
```

## Error Handling

The API includes comprehensive error handling for:
- Invalid email addresses
- Expired tokens
- Invalid tokens
- Database connection errors
- Password validation errors

## Future Enhancements

- [ ] Email service integration (SendGrid, AWS SES)
- [ ] Rate limiting for password reset requests
- [ ] Additional password strength validation
- [ ] Audit logging for security events
- [ ] Multi-factor authentication support