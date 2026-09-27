from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi
from dotenv import load_dotenv
import os
from pathlib import Path

BACKEND_ROOT = Path(__file__).resolve().parents[2]
load_dotenv(BACKEND_ROOT / ".env")

uri = os.getenv("MONGODB_URI")

if not uri:
    raise RuntimeError(
        f"MONGODB_URI is not configured. Add it to {BACKEND_ROOT / '.env'} "
        "or set it as an environment variable."
    )

client = MongoClient(uri, server_api=ServerApi('1'))

try:
    client.admin.command('ping')
    print("✅ Connected to MongoDB!")
except Exception as e:
    print("❌ Could not connect to MongoDB:", e)


def get_users_collection():
    db = client["users"]  
    return db["users"]

def get_songs_collection():
    db = client["songs"]  
    return db["songs"]
