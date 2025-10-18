from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid


class ProductBase(BaseModel):
    name: str
    category: str  # "Oversized", "Regular", "Slim"
    price: float
    image: str
    description: str
    featured: bool = False
    stock: int = 0


class ProductCreate(ProductBase):
    pass


class Product(ProductBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        from_attributes = True
