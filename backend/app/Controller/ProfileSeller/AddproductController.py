import uuid
import base64
from datetime import datetime, timezone
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Header
from app.Service.db_connection import get_supabase_client

router = APIRouter(prefix="/api/seller", tags=["Product"])

CATEGORY_TABLE = "category"
PRODUCT_TABLE = "product"


@router.get("/categories")
def get_categories():
    """Return category list for the dropdown."""
    supabase = get_supabase_client()
    res = supabase.table(CATEGORY_TABLE).select("category_id, category_name").order("category_id").execute()
    if getattr(res, "error", None):
        raise HTTPException(status_code=500, detail=str(res.error))
    return res.data


@router.post("/products")
async def create_product(
    product_name: str = Form(...),
    product_desc: str = Form(None),
    product_cat_id: int = Form(...),
    start_price: float = Form(...),

    # IMAGES
    product_img1: UploadFile = File(...),
    product_img2: UploadFile = File(None),
    product_img3: UploadFile = File(None),
    product_img4: UploadFile = File(None),
    product_img5: UploadFile = File(None),

    # TRUSTED USER HEADER
    user_id: str = Header(..., alias="X-User-Id"),
):
    """
    Create a product and store up to 5 images (BYTEA in Supabase).
    Seller is derived from X-User-Id header.
    """
    supabase = get_supabase_client()
    product_id = str(uuid.uuid4())

    async def read_as_b64(file: UploadFile | None):
        if not file:
            return None
        data = await file.read()
        return base64.b64encode(data).decode("utf-8")

    imgs = [
        await read_as_b64(product_img1),
        await read_as_b64(product_img2),
        await read_as_b64(product_img3),
        await read_as_b64(product_img4),
        await read_as_b64(product_img5),
    ]

    now_iso = datetime.now(timezone.utc).isoformat()

    record = {
        "product_id": product_id,
        "product_name": product_name,
        "product_desc": product_desc,
        "product_cat_id": product_cat_id,
        "seller_id": user_id,           # <— trust header
        "product_img":  imgs[0],
        "product_img2": imgs[1],
        "product_img3": imgs[2],
        "product_img4": imgs[3],
        "product_img5": imgs[4],
        "start_price": start_price,
        "start_time": now_iso,
        "status_id": 1,
    }

    ins = supabase.table(PRODUCT_TABLE).insert(record).execute()
    if getattr(ins, "error", None):
        raise HTTPException(status_code=500, detail=str(ins.error))

    return {"ok": True, "product_id": product_id, "message": "Product created successfully"}
