from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sys
from pathlib import Path
from app.Controller.loginAccount.LoginAccountController import router as user_router
from app.Controller.Passwordmanagement.ForgetPasswordController import router as forget_password_router
from app.Controller.Passwordmanagement.ResetPasswordController import router as reset_password_router

sys.path.append(str(Path(__file__).parent.parent))
from Service.db_connection import run_sql

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user_router)
app.include_router(forget_password_router)
app.include_router(reset_password_router)

@app.get("/")
def root():
    return {"message": "API is running!"}

    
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