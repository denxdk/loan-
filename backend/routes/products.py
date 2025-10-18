from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from motor.motor_asyncio import AsyncIOMotorDatabase
import logging

from models.product import Product, ProductCreate

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/products", tags=["products"])


def get_products_router(db: AsyncIOMotorDatabase):
    @router.get("", response_model=dict)
    async def get_products(
        search: Optional[str] = Query(None, description="Search in name or description"),
        category: Optional[str] = Query(None, description="Filter by category"),
        sort: Optional[str] = Query("featured", description="Sort option: price-low, price-high, featured"),
        featured: Optional[bool] = Query(None, description="Filter featured products")
    ):
        """
        Get all products with optional filtering and sorting
        """
        try:
            # Build query
            query = {}
            if search:
                query["$or"] = [
                    {"name": {"$regex": search, "$options": "i"}},
                    {"description": {"$regex": search, "$options": "i"}}
                ]
            if category:
                query["category"] = {"$regex": f"^{category}$", "$options": "i"}
            if featured is not None:
                query["featured"] = featured

            # Execute query
            cursor = db.products.find(query)

            # Apply sorting
            if sort == "price-low":
                cursor = cursor.sort("price", 1)
            elif sort == "price-high":
                cursor = cursor.sort("price", -1)
            elif sort == "featured":
                cursor = cursor.sort("featured", -1)

            products = await cursor.to_list(100)

            # Convert MongoDB _id to string and map to id
            for product in products:
                product["id"] = product.pop("_id")

            return {
                "products": products,
                "count": len(products)
            }

        except Exception as e:
            logger.error(f"Error fetching products: {e}")
            raise HTTPException(status_code=500, detail=str(e))

    @router.get("/{product_id}", response_model=Product)
    async def get_product(product_id: str):
        """
        Get a single product by ID
        """
        try:
            product = await db.products.find_one({"_id": product_id})
            if not product:
                raise HTTPException(status_code=404, detail="Product not found")

            product["id"] = product.pop("_id")
            return Product(**product)

        except HTTPException:
            raise
        except Exception as e:
            logger.error(f"Error fetching product {product_id}: {e}")
            raise HTTPException(status_code=500, detail=str(e))

    @router.post("", response_model=Product)
    async def create_product(product: ProductCreate):
        """
        Create a new product (Admin)
        """
        try:
            product_obj = Product(**product.dict())
            product_dict = product_obj.dict()
            product_dict["_id"] = product_dict.pop("id")

            result = await db.products.insert_one(product_dict)
            product_dict["id"] = product_dict.pop("_id")

            return Product(**product_dict)

        except Exception as e:
            logger.error(f"Error creating product: {e}")
            raise HTTPException(status_code=500, detail=str(e))

    return router
