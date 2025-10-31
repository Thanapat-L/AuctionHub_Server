from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from Service.db_connection import run_sql

app = FastAPI(title="AuctionHub API", version="1.0.0")

# Import routes after app creation to avoid circular imports
try:
    from routes.auth_routes import router as auth_router
    app.include_router(auth_router)
    print("✅ Auth routes loaded successfully")
except ImportError as e:
    print(f"⚠️ Warning: Could not load auth routes: {e}")
    print("API will run without auth endpoints")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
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
def query(sql_request: SQLRequest):           #  <------  ส่งคำสั่ง SQL มาในรูปแบบ JSON { "sql": "SELECT * FROM table_name;" }
    try:
        print("Received SQL query:", sql_request.sql) 
        rows = run_sql(sql_request.sql)
        # rows should now be a list[] from exec_sql()
        return {"rows": rows}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
