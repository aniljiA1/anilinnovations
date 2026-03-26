from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..models import PurchaseOrder, PurchaseOrderItem
from ..schemas import POCreate
from ..utils.calculate import calculate_total

from app import models

router = APIRouter(prefix="/po", tags=["Purchase Orders"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/")
def get_all_po(db: Session = Depends(get_db)):
    return db.query(models.PurchaseOrder).all()

@router.post("/")
def create_po(data: POCreate, db: Session = Depends(get_db)):
    total = calculate_total(data.items, db)

    po = PurchaseOrder(
        reference_no=data.reference_no,
        vendor_id=data.vendor_id,
        total_amount=total,
        status="CREATED"
    )

    db.add(po)
    db.commit()
    db.refresh(po)

    for item in data.items:
        db.add(PurchaseOrderItem(
            po_id=po.id,
            product_id=item.product_id,
            quantity=item.quantity
        ))

    db.commit()

    return {"message": "PO Created", "total": total}