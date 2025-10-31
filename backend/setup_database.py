import sys
import os
sys.path.append(os.path.dirname(__file__))

from Service.db_connection import run_sql

def setup_database():
    """Setup database tables for password reset functionality"""
    print("🗄️ Setting up database tables...")
    
    try:
        # Create users table
        users_table = """
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            username VARCHAR(50) UNIQUE NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            full_name VARCHAR(100),
            phone VARCHAR(20),
            role VARCHAR(20) DEFAULT 'buyer',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            is_active BOOLEAN DEFAULT true
        );
        """
        
        # Create password reset requests table
        reset_table = """
        CREATE TABLE IF NOT EXISTS password_reset_requests (
            id SERIAL PRIMARY KEY,
            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
            email VARCHAR(100) NOT NULL,
            reset_token VARCHAR(255) UNIQUE NOT NULL,
            expires_at TIMESTAMP NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            used BOOLEAN DEFAULT false,
            used_at TIMESTAMP NULL
        );
        """
        
        # Create indexes
        indexes = [
            "CREATE INDEX IF NOT EXISTS idx_password_reset_token ON password_reset_requests(reset_token);",
            "CREATE INDEX IF NOT EXISTS idx_password_reset_email ON password_reset_requests(email);",
            "CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);"
        ]
        
        # Insert test user
        test_user = """
        INSERT INTO users (username, email, password, full_name, phone, role) 
        VALUES (
            'testuser', 
            'test@example.com', 
            '482c811da5d5b4bc6d497ffa98491e38',
            'Test User',
            '0123456789',
            'buyer'
        ) ON CONFLICT (email) DO NOTHING;
        """
        
        # Execute queries
        print("Creating users table...")
        run_sql(users_table)
        print("✅ Users table created")
        
        print("Creating password_reset_requests table...")
        run_sql(reset_table)
        print("✅ Password reset requests table created")
        
        print("Creating indexes...")
        for index in indexes:
            run_sql(index)
        print("✅ Indexes created")
        
        print("Inserting test user...")
        run_sql(test_user)
        print("✅ Test user inserted")
        
        # Verify setup
        print("\n🔍 Verifying setup...")
        user_count = run_sql("SELECT COUNT(*) as count FROM users;")
        print(f"Users in database: {user_count[0]['count']}")
        
        test_user_check = run_sql("SELECT username, email FROM users WHERE email = 'test@example.com';")
        if test_user_check:
            print(f"✅ Test user found: {test_user_check[0]['username']} ({test_user_check[0]['email']})")
        else:
            print("❌ Test user not found")
            
        print("\n✨ Database setup completed successfully!")
        
    except Exception as e:
        print(f"❌ Error setting up database: {e}")
        return False
    
    return True

if __name__ == "__main__":
    setup_database()