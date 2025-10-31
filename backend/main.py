from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from Service.db_connection import run_sql
from routes.auth_routes import router as auth_router

app = FastAPI(title="AuctionHub API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include authentication routes
app.include_router(auth_router)

@app.get("/")
def root():
    return {"message": "FastAPI + Supabase connected!"}

class SQLRequest(BaseModel):
    sql: str

@app.post("/query")
def query(sql_request: SQLRequest):           #  <------  ส่งคำสั่ง SQL มาในรูปแบบ JSON { "sql": "SELECT * FROM table_name;" }
    try:
        print("Received SQL query:", sql_request.sql) 
        rows = run_sql(sql_request.sql)
        # rows should now be a list[] from exec_sql()
        return {"rows": rows}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
