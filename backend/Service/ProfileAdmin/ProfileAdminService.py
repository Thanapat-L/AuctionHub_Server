from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from Service.db_connection import get_supabase_client, run_sql

router = APIRouter(prefix="/admin", tags=["Admin"])

class RoleUpdateIn(BaseModel):
    role: str

@router.get("/users")
def list_users():
    try:
        # supabase = get_supabase_client()

        # resp = (
        #     supabase
        #         .table("users")
        #         .select("user_id, user_name, user_email, role_id, created_at")
        #         .order("created_at", desc=True)
        #         .execute()
        # )

        # if getattr(resp, "error", None):
        #     raise Exception(resp.error)

        rows = run_sql("SELECT * FROM users")

        ROLE_MAP = {
            "00001": "admin",
            "00002": "seller",
            "00003": "buyer",
        }

        result = []

        for r in rows:
            user = {
                "user_id": r.get("user_id"),
                "name": r.get("user_name"),
                "email": r.get("user_email"),
                "role": ROLE_MAP.get(r.get("role_id"), ""),
                "created_at": r.get("created_at"),
            }
            result.append(user)

        return result

    except Exception as e:
        print("ERROR in /admin/users:", e)
        raise HTTPException(status_code=500, detail=str(e))



@router.put("/users/{user_id}/role")
def update_role(user_id: str, body: RoleUpdateIn):
    try:
        new_role_text = body.role  # e.g. "seller"

        ALLOWED = {"admin", "seller", "buyer"}
        if new_role_text not in ALLOWED:
            raise HTTPException(status_code=400, detail="Invalid role")

        # map readable -> DB code
        ROLE_CODE_MAP = {
            "admin": "00001",
            "seller": "00002",
            "buyer": "00003",
        }

        role_code = ROLE_CODE_MAP[new_role_text]

        supabase = get_supabase_client()
        resp = (
            supabase
                .table("users")
                .update({"role_id": role_code})
                .eq("user_id", user_id)
                .execute()
        )

        if getattr(resp, "error", None):
            raise Exception(resp.error)

        if not resp.data:
            raise HTTPException(status_code=404, detail="User not found")

        return {
            "ok": True,
            "user_id": user_id,
            "role": new_role_text,
        }

    except HTTPException:
        raise
    except Exception as e:
        print("ERROR in update_role:", e)
        raise HTTPException(status_code=500, detail=str(e))



@router.delete("/users/{user_id}")
def delete_user(user_id: str):
    try:
        supabase = get_supabase_client()
        resp = (
            supabase
                .table("users")
                .delete()
                .eq("user_id", user_id)
                .execute()
        )

        if getattr(resp, "error", None):
            raise Exception(resp.error)

        if not resp.data:
            raise HTTPException(status_code=404, detail="User not found")

        return {"ok": True, "user_id": user_id}

    except HTTPException:
        raise
    except Exception as e:
        print("ERROR in delete_user:", e)
        raise HTTPException(status_code=500, detail=str(e))

