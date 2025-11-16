from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, condecimal
from datetime import datetime
from app.Model.Bidding.BiddingModel import BiddingModel

router = APIRouter(tags=["Bidding"])

# ======================================================
# FIXED CLOCK
# ======================================================
VIRTUAL_START = datetime(2025, 10, 21, 3, 0, 0)

def get_virtual_now() -> datetime:
    now = datetime.now()
    return VIRTUAL_START.replace(
        minute=now.minute,
        second=now.second,
        microsecond=0
    )

# ======================================================
# REQUEST MODEL
# ======================================================
class BidRequest(BaseModel):
    product_id: str
    bid_amount: condecimal(gt=0)

# ======================================================
# FRONT PAGE: VIRTUAL TIME (for countdown)
# ======================================================
@router.get("/products/time/virtual")
def get_virtual_time():
    """
    Return virtual seconds for syncing countdown.
    BiddingNow.jsx expects: { "seconds": <int> }
    """
    virtual_now = get_virtual_now()
    return {"seconds": virtual_now.second}

# ======================================================
# FRONT PAGE: CURRENT BIDDING PRODUCT
# ======================================================
@router.get("/products/bidding-now")
def get_bidding_now():
    """
    Return the product that is currently in bidding.
    BiddingNow.jsx expects: { "bidding_now": {...} } or { "bidding_now": None }
    """
    # TODO: change this to your real query function
    # e.g. BiddingModel.get_current_bidding_product()
    product = BiddingModel.get_current_bidding_product()

    if not product:
        return {"bidding_now": None}

    product["virtual_now"] = get_virtual_now().strftime("%Y-%m-%d %H:%M:%S")
    return {"bidding_now": product}

# ======================================================
# BIDS API (existing)
# ======================================================
@router.get("/bids/product/{product_id}")
def get_product(product_id: str):
    product = BiddingModel.get_product(product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    product["virtual_now"] = get_virtual_now().strftime("%Y-%m-%d %H:%M:%S")
    return product

@router.post("/bids/create")
def create_bid(payload: BidRequest):
    product_id = payload.product_id
    bidder_id = "ce729402-fcac-4c62-868d-3d04800c5db7"  # temp

    result = BiddingModel.insert_bid(
        product_id=product_id,
        bidder_id=bidder_id,
        bid_amount=float(payload.bid_amount),
    )

    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])

    return {
        "status": "success",
        "message": "Bid placed successfully",
        "new_price": result["new_price"],
        "data": result["bid"],
    }

@router.get("/bids/product/{product_id}/bids")
def get_all_bids(product_id: str):
    bids = BiddingModel.get_all_bids(product_id)
    return {"total_bids": len(bids), "bids": bids}

@router.get("/bids/product/{product_id}/highest")
def get_highest_bid(product_id: str):
    highest = BiddingModel.get_highest_bid(product_id)
    start_price = BiddingModel.get_product_start_price(product_id)

    if not highest:
        return {"highest_bid": start_price, "message": "No bids yet."}

    return {
        "highest_bid": float(highest["bid_amount"]),
        "data": highest,
    }

@router.get("/bids/product/{product_id}/latest")
def get_latest_bid(product_id: str):
    bid_id = BiddingModel.get_latest_bid(product_id)
    return {"bid_id": bid_id}
