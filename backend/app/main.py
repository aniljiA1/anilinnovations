from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware  # ✅ ADD THIS

from app.routes import vendor, product, purchase_order
from app.database import engine
from app import models

app = FastAPI()

# ✅ ADD CORS HERE (VERY IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend (React)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ CREATE TABLES
models.Base.metadata.create_all(bind=engine)

# Routes
app.include_router(vendor.router)
app.include_router(product.router)
app.include_router(purchase_order.router)