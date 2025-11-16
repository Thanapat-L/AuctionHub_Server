from fastapi import APIRouter
from datetime import datetime, timedelta
# from app.Service.supabase import supabase
from app.Service.db_connection import get_supabase_client

router = APIRouter(prefix="/products", tags=["Products"])

# ======================================================
# ✅ FIXED CLOCK
# ======================================================
VIRTUAL_START = datetime(2025, 10, 21, 3, 0, 0)
REAL_START = datetime(2025, 11, 13, 0, 0, 0)

def get_virtual_now() -> datetime:
    """
    Virtual hour is always 03:00 — only minutes and seconds follow real time.
    Example:
      Real 02:10 -> Virtual 03:10
      Real 02:55 -> Virtual 03:55
    """
    now = datetime.now()
    return VIRTUAL_START.replace(minute=now.minute, second=now.second, microsecond=0)


# ======================================================
# ✅ UPCOMING PRODUCTS
# ======================================================
@router.get("/upcoming")
def get_upcoming_products(limit: int = 60):
    """
    Return upcoming product list — mapped to fixed virtual time slots.
    """
    supabase = get_supabase_client()

    res = (
        supabase.table("product")
        .select(
            "product_id, product_name, product_desc, product_img, "
            "start_price, seller_id, start_time, end_time"
        )
        .order("start_time", desc=False)
        .limit(limit)
        .execute()
    )
    
    products = res.data or []
    
    print("Fetched upcoming products:", len(products))

    virtual_items = []
    for i, prod in enumerate(products):
        virtual_time = VIRTUAL_START + timedelta(minutes=i)
        virtual_items.append({
            "virtual_start": virtual_time.strftime("%Y-%m-%d %H:%M:%S"),
            "real_product_id": prod.get("product_id"),
            "product_name": prod.get("product_name"),
            "product_desc": prod.get("product_desc"),
            "product_img": prod.get("product_img"),
            "start_price": prod.get("start_price"),
            "seller_id": prod.get("seller_id"),
        })

    return {
        "virtual_time": get_virtual_now().strftime("%Y-%m-%d %H:%M:%S"),
        "items": virtual_items,
    }


# ======================================================
# ✅ CURRENTLY BIDDING PRODUCT
# ======================================================
@router.get("/bidding-now")
def get_bidding_now():
    """
    Always show the product whose virtual minute matches real time.
    (Hour is always fixed at 03)
    """
    virtual_now = get_virtual_now()
    next_minute = virtual_now + timedelta(minutes=1)

    supabase = get_supabase_client()

    res = (
        supabase.table("product")
        .select(
            "product_id, product_name, product_desc, product_img, "
            "start_price, seller_id, start_time, end_time"
        )
        .gte("start_time", virtual_now.strftime("%Y-%m-%d %H:%M:%S"))
        .lt("start_time", next_minute.strftime("%Y-%m-%d %H:%M:%S"))
        .limit(1)
        .execute()
    )

    data = res.data or []
    return {
        "virtual_now": virtual_now.strftime("%Y-%m-%d %H:%M:%S"),
        "bidding_now": data[0] if data else None,
    }

# ======================================================
# ✅ DEBUG /time/virtual ENDPOINT
# ======================================================
@router.get("/time/virtual")
def get_virtual_time():
    """
    Returns current virtual seconds for perfect frontend sync.
    Frontend expects field: seconds
    """
    now = datetime.now()
    virtual_now = get_virtual_now()

    return {
        "virtual_time": virtual_now.strftime("%Y-%m-%d %H:%M:%S"),
        "real_time": now.strftime("%Y-%m-%d %H:%M:%S"),
        "hour": virtual_now.hour,
        "minute": virtual_now.minute,
        "seconds": now.second,    # 🔥 required for countdown sync
    }

# ======================================================
# ✅ NEXT REFRESH ENDPOINT
# ======================================================
@router.get("/time/next-refresh")
def get_next_refresh():
    """
    Returns how many seconds remain until the next virtual minute tick.
    Example:
      If real time is 02:55:27 → virtual 03:55:27
      Then next refresh = 33 seconds (until 03:56)
    """
    now = datetime.now()
    virtual_now = get_virtual_now()

    # Calculate seconds until next minute
    seconds_until_next_min = 60 - now.second
    next_virtual = virtual_now + timedelta(minutes=1)
    next_virtual = next_virtual.replace(second=0, microsecond=0)

    return {
        "virtual_now": virtual_now.strftime("%Y-%m-%d %H:%M:%S"),
        "next_refresh_at": next_virtual.strftime("%Y-%m-%d %H:%M:%S"),
        "seconds_left": seconds_until_next_min
    }