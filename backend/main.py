import sys
import os
from pathlib import Path

# Add backend directory to Python path
backend_dir = Path(__file__).parent
sys.path.insert(0, str(backend_dir))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.Service.db_connection import run_sql
from app.Service.ProfileAdmin import ProfileAdminService
from app.Controller.loginAccount.LoginAccountController import router as login_router
from app.Controller.CreateAccount.CreateAccountController import router as create_account_router
from app.Controller.ProfileSeller.MycredentialController import router as mycred_router
from app.Controller.Passwordmanagement.ForgetPasswordController import router as forget_password_router
from app.Controller.Passwordmanagement.ResetPasswordController import router as reset_password_router


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:8080"],  # ✅ เพิ่ม port 3000
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "FastAPI + Supabase connected!"}

class SQLRequest(BaseModel):
    sql: str

@app.post("/query")
def query(sql_request: SQLRequest):
    try:
        print("Received SQL query:", sql_request.sql)
        rows = run_sql(sql_request.sql)
        return {"rows": rows}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ✅ Register routers
app.include_router(ProfileAdminService.router)
app.include_router(login_router)
app.include_router(create_account_router)
app.include_router(mycred_router)
app.include_router(forget_password_router)  # ✅ Password management
app.include_router(reset_password_router)   # ✅ Password management

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8080, reload=True)
