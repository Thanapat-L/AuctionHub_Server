from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
from Model.Home.WinnerHistoryModel import get_recent_winners

# Controller exposes /api/winners/ (GET)
router = APIRouter(prefix="/api/winners", tags=["home"])

@router.get("/", response_model=List[Dict[str, Any]])
def list_winners(limit: int = 20):
    """
    Returns recent winners for WinnerHistory.jsx.

    Frontend fields required (commented):
      - id
      - sku
      - winnerName
      - finalPrice
      - imageUrl
    """
    try:
        data = get_recent_winners(limit=limit)
        return data
    except Exception as e:
        # keep error small for frontend
        raise HTTPException(status_code=500, detail="Unable to load winners")