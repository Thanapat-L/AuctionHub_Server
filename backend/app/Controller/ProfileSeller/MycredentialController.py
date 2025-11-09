import hashlib
from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException, Header, status
from app.Model.ProfileSeller.MyCredentialModel import PasswordChangeIn
from app.Service.db_connection import get_supabase_client

router = APIRouter(prefix="/api/seller", tags=["MyCredential"])

def md5_hash(password: str) -> str:
    return hashlib.md5(password.encode("utf-8")).hexdigest()

@router.put("/password")
def change_password(
    body: PasswordChangeIn,
    user_id: str = Header(..., alias="X-User-Id"),  # TEMP until JWT
):
    supabase = get_supabase_client()

    # 1) Fetch current hash
    resp = (
        supabase.table("users")
        .select("password")
        .eq("user_id", user_id)
        .single()
        .execute()
    )
    if getattr(resp, "error", None):
        raise HTTPException(status_code=500, detail=str(resp.error))
    if not resp.data:
        raise HTTPException(status_code=404, detail="User not found")

    current_hash = (resp.data or {}).get("password") or ""

    # 2) Verify current password
    if md5_hash(body.current_password) != current_hash:
        print("Current password hash:", md5_hash(body.current_password))
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect",
        )

    # 3) Update with MD5 (matches your create-user logic)
    new_hash = md5_hash(body.new_password)
    now_iso = datetime.now(timezone.utc).isoformat()

    upd = (
        supabase.table("users")
        .update({"password": new_hash, "update_at": now_iso})
        .eq("user_id", user_id)
        .execute()
    )
    if getattr(upd, "error", None):
        raise HTTPException(status_code=500, detail=str(upd.error))

    return {"ok": True, "message": "Password updated"}
