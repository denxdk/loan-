from fastapi import APIRouter, HTTPException, Query
from motor.motor_asyncio import AsyncIOMotorDatabase
import logging
from typing import Optional
import random

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/recommendations", tags=["recommendations"])


def get_recommendations_router(db: AsyncIOMotorDatabase):
    @router.get("")
    async def get_recommendations(
        product_id: Optional[str] = Query(None, description="Get recommendations based on a product"),
        category: Optional[str] = Query(None, description="Filter by category"),
        limit: int = Query(4, description="Number of recommendations")
    ):
        """
        Get AI-powered product recommendations
        """
        try:
            recommendations = []

            if product_id:
                # Find the product
                product = await db.products.find_one({"_id": product_id})
                if not product:
                    raise HTTPException(status_code=404, detail="Product not found")

                # Get similar products (same category, similar price range)
                price_min = product["price"] * 0.7
                price_max = product["price"] * 1.3

                query = {
                    "_id": {"$ne": product_id},
                    "category": product["category"],
                    "price": {"$gte": price_min, "$lte": price_max}
                }

                similar_products = await db.products.find(query).limit(limit).to_list(limit)

                # If not enough, get from same category
                if len(similar_products) < limit:
                    remaining = limit - len(similar_products)
                    more_products = await db.products.find(
                        {
                            "_id": {"$nin": [p["_id"] for p in similar_products] + [product_id]},
                            "category": product["category"]
                        }
                    ).limit(remaining).to_list(remaining)
                    similar_products.extend(more_products)

                # Add reason for recommendation
                for p in similar_products:
                    p["id"] = p.pop("_id")
                    p["reason"] = f"Similar to {product['name']} - {product['category']} fit"
                    recommendations.append(p)

            else:
                # General recommendations - featured or random
                query = {}
                if category:
                    query["category"] = {"$regex": f"^{category}$", "$options": "i"}

                # Prioritize featured
                featured_products = await db.products.find(
                    {**query, "featured": True}
                ).limit(limit).to_list(limit)

                # If not enough featured, add more
                if len(featured_products) < limit:
                    remaining = limit - len(featured_products)
                    more_products = await db.products.find(
                        {
                            **query,
                            "_id": {"$nin": [p["_id"] for p in featured_products]}
                        }
                    ).limit(remaining).to_list(remaining)
                    featured_products.extend(more_products)

                for p in featured_products:
                    p["id"] = p.pop("_id")
                    p["reason"] = "Featured product" if p.get("featured") else "Popular choice"
                    recommendations.append(p)

            return {
                "recommendations": recommendations[:limit]
            }

        except HTTPException:
            raise
        except Exception as e:
            logger.error(f"Error generating recommendations: {e}")
            raise HTTPException(status_code=500, detail=str(e))

    return router
