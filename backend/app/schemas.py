from pydantic import BaseModel
from typing import List, Optional

# -------- Vendor --------
class VendorBase(BaseModel):
    name: str
    contact: str
    rating: float

class VendorCreate(VendorBase):
    pass

class VendorResponse(VendorBase):
    id: int

    class Config:
        from_attributes = True


# -------- Product --------
class ProductBase(BaseModel):
    name: str
    sku: str
    unit_price: float
    stock_level: int

class ProductCreate(ProductBase):
    pass

class ProductResponse(ProductBase):
    id: int

    class Config:
        from_attributes = True


# -------- Purchase Order Item --------
class POItem(BaseModel):
    product_id: int
    quantity: int


# -------- Purchase Order --------
class POCreate(BaseModel):
    reference_no: str
    vendor_id: int
    items: List[POItem]

class POResponse(BaseModel):
    id: int
    reference_no: str
    vendor_id: int
    total_amount: float
    status: str

    class Config:
        from_attributes = True