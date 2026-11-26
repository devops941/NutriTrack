import asyncio
import sys
from pathlib import Path
from datetime import datetime, timezone
from bson import ObjectId

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from motor.motor_asyncio import AsyncIOMotorClient
from app.config.settings import settings
from app.core.security import hash_password
from app.food_data.seed_foods import CATEGORIES, REFERENCE_FOODS
from app.food_data.seed_targets import REFERENCE_SETS

async def reset_database():
    print("=" * 65)
    print(f"RESETTING DATABASE: '{settings.MONGODB_DATABASE}'")
    print("=" * 65)

    client = AsyncIOMotorClient(
        settings.MONGODB_URI,
        serverSelectionTimeoutMS=10000,
        connectTimeoutMS=10000
    )
    db = client[settings.MONGODB_DATABASE]

    # Verify connection
    await client.admin.command("ping")
    print("✓ Successfully connected to MongoDB Atlas.")

    # 1. Drop existing collections to ensure a 100% clean state without index conflicts
    existing_colls = await db.list_collection_names()
    print(f"\n--- 1. Dropping existing collections ({len(existing_colls)} found) ---")
    for col in existing_colls:
        if not col.startswith("system."):
            await db[col].drop()
            print(f"  ✓ Dropped: '{col}'")

    # 2. Re-create all standard database indexes (matching app/main.py)
    print("\n--- 2. Initializing Standard Database Indexes ---")
    # Users & Profiles
    await db.users.create_index("email", unique=True)
    await db.users.create_index("status")
    await db.users.create_index("roles")
    await db.user_profiles.create_index("userId", unique=True)

    # Auth & Tokens
    await db.refresh_tokens.create_index("tokenHash", unique=True)
    await db.refresh_tokens.create_index("expiresAt", expireAfterSeconds=0)

    # Foods & Categories
    await db.food_categories.create_index("slug", unique=True)
    await db.foods.create_index([("normalizedName", "text"), ("name", "text")])
    await db.foods.create_index("categoryId")
    await db.foods.create_index("verificationStatus")
    await db.foods.create_index("barcode")

    # Food Labels & OCR
    await db.food_labels.create_index("userId")
    await db.food_labels.create_index("status")
    await db.label_extractions.create_index("labelId")
    await db.audit_logs.create_index("labelId")

    # Meals
    await db.meals.create_index([("userId", 1), ("dateStr", 1)])
    await db.meals.create_index([("userId", 1), ("consumedAt", 1)])
    await db.saved_meals.create_index([("userId", 1), ("name", 1)])

    # Reference Targets & Comparison
    await db.reference_sets.create_index("code", unique=True)
    await db.user_targets.create_index("userId", unique=True)
    await db.comparison_history.create_index([("userId", 1), ("comparedAt", -1)])

    # Plans & Reports
    await db.meal_plans.create_index([("userId", 1), ("date", 1)], unique=True)
    await db.reports.create_index([("userId", 1), ("generatedAt", -1)])
    print("✓ All indexes created cleanly.")

    # 3. Seed Master Categories
    print("\n--- 3. Seeding Food Categories ---")
    cat_id_map = {}
    for cat in CATEGORIES:
        res = await db.food_categories.find_one_and_update(
            {"slug": cat["slug"]},
            {"$set": cat},
            upsert=True,
            return_document=True
        )
        cat_id_map[cat["slug"]] = res["_id"]
    print(f"✓ Seeded {len(CATEGORIES)} food categories.")

    # 4. Seed Reference Foods
    print("\n--- 4. Seeding Reference Food Library ---")
    now = datetime.now(timezone.utc)
    for food in REFERENCE_FOODS:
        slug = food["categorySlug"]
        doc = food.copy()
        del doc["categorySlug"]
        doc["categoryId"] = cat_id_map.get(slug)
        doc["createdAt"] = now
        doc["updatedAt"] = now
        await db.foods.update_one(
            {"normalizedName": doc["normalizedName"]},
            {"$set": doc},
            upsert=True
        )
    print(f"✓ Seeded {len(REFERENCE_FOODS)} verified reference foods.")

    # 5. Seed Authoritative Reference Sets (ICMR & WHO)
    print("\n--- 5. Seeding Reference Baselines (ICMR-NIN & WHO) ---")
    for ref in REFERENCE_SETS:
        await db.reference_sets.update_one(
            {"code": ref["code"]},
            {"$set": ref},
            upsert=True
        )
    print(f"✓ Seeded {len(REFERENCE_SETS)} clinical dietary target sets.")

    # 6. Seed Clean Default User & Admin Accounts
    print("\n--- 6. Setting Up Clean Default User & Admin Accounts ---")

    # 6a. Admin User (admin@gmail.com / admin123)
    admin_id = ObjectId()
    admin_email = "admin@gmail.com"
    admin_doc = {
        "_id": admin_id,
        "email": admin_email,
        "passwordHash": hash_password("admin123"),
        "fullName": "System Administrator",
        "roles": ["super_administrator", "administrator", "nutrition_analyst", "food_reviewer", "standard_user"],
        "status": "active",
        "isVerified": True,
        "isOnboarded": True,
        "createdAt": now,
        "updatedAt": now
    }
    await db.users.insert_one(admin_doc)

    admin_profile = {
        "userId": admin_id,
        "displayName": "System Administrator",
        "biometrics": {
            "heightCm": 175.0,
            "weightKg": 70.0,
            "age": 30,
            "gender": "male"
        },
        "activityLevel": "moderately_active",
        "dietaryPreferences": ["healthy_balance"],
        "allergies": [],
        "excludedIngredients": [],
        "preferredUnits": "metric",
        "createdAt": now,
        "updatedAt": now
    }
    await db.user_profiles.insert_one(admin_profile)
    print(f"  ✓ Admin account created: {admin_email} (password: admin123)")

    # 6b. Standard User (gokul@gmail.com / password123)
    user_id = ObjectId()
    user_email = "gokul@gmail.com"
    user_doc = {
        "_id": user_id,
        "email": user_email,
        "passwordHash": hash_password("password123"),
        "fullName": "Gokul",
        "roles": ["standard_user"],
        "status": "active",
        "isVerified": True,
        "isOnboarded": True,
        "createdAt": now,
        "updatedAt": now
    }
    await db.users.insert_one(user_doc)

    user_profile = {
        "userId": user_id,
        "displayName": "Gokul",
        "biometrics": {
            "heightCm": 172.0,
            "weightKg": 68.0,
            "age": 22,
            "gender": "male"
        },
        "activityLevel": "lightly_active",
        "dietaryPreferences": ["vegetarian"],
        "allergies": [],
        "excludedIngredients": [],
        "preferredUnits": "metric",
        "createdAt": now,
        "updatedAt": now
    }
    await db.user_profiles.insert_one(user_profile)
    print(f"  ✓ Standard user account created: {user_email} (password: password123)")

    # 7. Final Inspection & Verification
    print("\n" + "=" * 65)
    print("DATABASE STATUS SUMMARY AFTER PROPER RESET:")
    print("=" * 65)
    colls = await db.list_collection_names()
    for col in sorted(colls):
        count = await db[col].count_documents({})
        print(f"  • {col:25}: {count} documents")

    print("\n✓ Database cleanup and initialization complete!")
    client.close()

if __name__ == "__main__":
    asyncio.run(reset_database())
