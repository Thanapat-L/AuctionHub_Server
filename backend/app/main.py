from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent.parent))
from Service.db_connection import run_sql

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class UserLogin(BaseModel):
    email: str
    password: str

@app.get("/")
def root():
    return {"message": "API is running!"}

@app.post("/api/users/login")
async def login(user_login: UserLogin):
    try:
        print(f"🔐 Login: {user_login.email}")
        
        # ✅ SELECT password ด้วย
        sql = f"SELECT user_id, user_email, role_id, user_name, address, password FROM users WHERE user_email = '{user_login.email}' LIMIT 1"
        rows = run_sql(sql)
        
        print(f"📊 Result: {rows}")
        
        if not rows:
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        user = rows[0]
        
        # ✅ ตอนนี้เช็คได้แล้ว
        if user['password'] != user_login.password:
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        print(f"✅ Login successful!")
        
        # ✅ ส่งกลับโดยไม่มี password
        return {
            "message": "Login successful!",
            "user": {
                "user_id": user['user_id'],
                "email": user['user_email'],
                "user_name": user['user_name'],
                "address": user['address'],
                "role_id": user['role_id']
                # ❌ ไม่ส่ง password
            },
            "token": "dummy-jwt-token"
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"💥 Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
    
@app.post("/query")
def query(sql_request):
    try:
        rows = run_sql(sql_request.sql)
        return {"rows": rows}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/test-db")
async def test_db():
    try:
        sql = "SELECT user_email, password FROM users LIMIT 1"
        rows = run_sql(sql)
        return {
            "success": True,
            "data": rows
        }
    except Exception as e:
        return {"error": str(e)}