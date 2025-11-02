from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.Service.db_connection import run_sql
from app.Service.ProfileAdmin import ProfileAdminService
from app.Controller.loginAccount.LoginAccountController import router as login_router  # ✅ เพิ่ม login router
from app.Controller.Home import WinnerHistoryController,CategoriesController,ExploreProductController, ComingUpController
from app.Service.ProfileAdmin import ProfileAdminService   # or user_service if renamed
import Controller.CreateAccount.CreateAccountController as CreateAccount


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # ✅ เพิ่ม port 3000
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
app.include_router(WinnerHistoryController.router)
app.include_router(CategoriesController.router)
app.include_router(ExploreProductController.router)
app.include_router(ComingUpController.router)
app.include_router(login_router)  # ✅ เพิ่ม login endpoint

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000, reload=True)
