-- Password Reset Token Migration
-- Add columns to users table for password reset functionality

-- Add reset_token column (stores UUID token)
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS reset_token TEXT;

-- Add reset_token_expiry column (stores ISO timestamp)
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS reset_token_expiry TEXT;

-- Optional: Add index for faster token lookups
CREATE INDEX IF NOT EXISTS idx_users_reset_token ON users(reset_token);
