from sqlalchemy.orm import Session
from . import models

# -------- Vendor --------
def create_vendor(db: Session, vendor):
    db_vendor = models.Vendor(**vendor.dict())
    db.add(db_vendor)
    db.commit()
    db.refresh(db_vendor)
    return db_vendor

def get_vendors(db: Session):
    return db.query(models.Vendor).all()


# -------- Product --------
def create_product(db: Session, product):
    db_product = models.Product(**product.dict())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

def get_products(db: Session):
    return db.query(models.Product).all()


# -------- Purchase Orders --------
def get_purchase_orders(db: Session):
    return db.query(models.PurchaseOrder).all()