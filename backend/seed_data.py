# Seed data for ZEUS STORE
# Run this script once to populate the database with initial products

import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Products from frontend mock.js
PRODUCTS = [
    {
        "_id": "1",
        "name": "NEON THUNDER HOODIE",
        "category": "Oversized",
        "price": 1499,
        "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
        "description": "Premium oversized hoodie with neon accents. Built for street dominance.",
        "featured": True,
        "stock": 45
    },
    {
        "_id": "2",
        "name": "TECH JOGGERS PRO",
        "category": "Regular",
        "price": 1099,
        "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop",
        "description": "Futuristic fabric with moisture-wicking technology.",
        "featured": True,
        "stock": 32
    },
    {
        "_id": "3",
        "name": "FEATHER LIGHT TEE",
        "category": "Slim",
        "price": 799,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
        "description": "Ultra-lightweight performance tee. Breathable excellence.",
        "featured": True,
        "stock": 78
    },
    {
        "_id": "4",
        "name": "POWER STORM JACKET",
        "category": "Oversized",
        "price": 2399,
        "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
        "description": "Weather-resistant jacket with bold design. Command attention.",
        "featured": True,
        "stock": 18
    },
    {
        "_id": "5",
        "name": "CYBER SWEATPANTS",
        "category": "Regular",
        "price": 1299,
        "image": "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop",
        "description": "Next-gen comfort meets street style.",
        "featured": False,
        "stock": 55
    },
    {
        "_id": "6",
        "name": "APEX BOMBER",
        "category": "Regular",
        "price": 1899,
        "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
        "description": "Classic bomber with modern edge. Timeless power.",
        "featured": False,
        "stock": 28
    },
    {
        "_id": "7",
        "name": "NEON PULSE SHORTS",
        "category": "Slim",
        "price": 899,
        "image": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop",
        "description": "Summer essential with neon detailing.",
        "featured": False,
        "stock": 92
    },
    {
        "_id": "8",
        "name": "URBAN CARGO PANTS",
        "category": "Oversized",
        "price": 1599,
        "image": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop",
        "description": "Multiple pockets, maximum utility. Street-ready design.",
        "featured": False,
        "stock": 41
    }
]


async def seed_database():
    """Seed the database with initial product data"""
    mongo_url = os.environ['MONGO_URL']
    db_name = os.environ['DB_NAME']

    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]

    # Check if products already exist
    count = await db.products.count_documents({})
    if count > 0:
        print(f"Database already has {count} products. Skipping seed.")
        return

    # Insert products
    result = await db.products.insert_many(PRODUCTS)
    print(f"✅ Seeded {len(result.inserted_ids)} products successfully!")

    # Create indexes
    await db.products.create_index("name")
    await db.products.create_index("category")
    await db.products.create_index("featured")
    await db.chat_history.create_index("session_id")
    await db.chat_history.create_index("timestamp")
    print("✅ Created database indexes")

    client.close()


if __name__ == "__main__":
    asyncio.run(seed_database())
