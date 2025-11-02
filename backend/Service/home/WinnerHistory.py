from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
from Service.db_connection import run_sql
from Service.db_connection import get_supabase_client


supabase = get_supabase_client()
router = APIRouter()  # will be registered in main.py

SAMPLE_PLACEHOLDER = "https://via.placeholder.com/400x400?text=No+Image"
SAMPLE_DATA = [
    {"id": 1, "sku": "RC20-9876", "winnerName": "Buyer01", "finalPrice": 260, "imageUrl": SAMPLE_PLACEHOLDER},
    {"id": 2, "sku": "LUX98-1985", "winnerName": "Buyer02", "finalPrice": 960, "imageUrl": SAMPLE_PLACEHOLDER},
    # ...
]


@router.get("/api/winners", response_model=List[Dict[str, Any]])
def list_winners(limit: int = 20):
    """
    Returns recent winners for the frontend WinnerHistory.jsx.
    Frontend fields required:
      - id        : unique id (used as React key)
      - sku       : product identifier
      - winnerName: display name of winner
      - finalPrice: numeric final price
      - imageUrl  : product image (use placeholder when missing)
    """
    try:
        # Example SQL (adjust table/column names to your schema)
        sql = f"""
            SELECT id, sku, winner_name, final_price, image_url
            FROM winners
            ORDER BY created_at DESC
            LIMIT {int(limit)}
        """

        db_resp = run_sql(sql)

        # run_sql in your project may return a dict with { status, rows } or the rows directly.
        # Handle both shapes defensively:

        rows = None
        if isinstance(db_resp, dict) and db_resp.get("status") == "ok":
            rows = db_resp.get("rows", [])
        elif isinstance(db_resp, dict) and "rows" in db_resp:
            rows = db_resp.get("rows", [])
        elif isinstance(db_resp, list):
            rows = db_resp
        else:
            rows = []

        if rows:
            result = []
            for r in rows:
                # map DB column names to frontend keys
                result.append({
                    "id": r.get("id"),
                    "sku": r.get("sku"),
                    "winnerName": r.get("winner_name") or r.get("winnerName"),
                    "finalPrice": r.get("final_price") or r.get("finalPrice"),
                    "imageUrl": r.get("image_url") or r.get("imageUrl") or SAMPLE_PLACEHOLDER,
                })
            return result[:limit]

        # fallback/sample when DB empty or unavailable
        return SAMPLE_DATA[:limit]

    except Exception as e:
        # keep error payload small for frontend consumption
        raise HTTPException(status_code=500, detail="Unable to load winners")
