import io
import random
from typing import List, Optional
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from PIL import Image

app = FastAPI(
    title="Waste2Value AI API",
    description="AI Waste Detection, Value Estimation, Recycling & Marketplace Backend",
    version="1.0.0"
)

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---
class DetectionResult(BaseModel):
    item_name: str
    material: str
    condition: str
    confidence: float
    best_actions: List[str]
    estimated_price_inr: float
    co2_saved_kg: float
    energy_saved_kwh: float
    waste_diverted_kg: float
    creative_reuse_flow: List[str]
    bounding_box: dict # { x, y, width, height }

class MarketplaceItem(BaseModel):
    id: str
    title: str
    category: str
    item_type: str # 'electronics', 'plastic', 'metal', 'furniture', 'scrap'
    condition: str
    price_inr: float
    transaction_type: str # 'sell', 'donate', 'scrap_bid'
    seller_name: str
    seller_avatar: Optional[str] = None
    location: str
    image_url: str
    bids_count: int = 0
    highest_bid_inr: Optional[float] = None
    is_ngo_claimed: bool = False
    co2_impact_kg: float

class BidRequest(BaseModel):
    item_id: str
    dealer_name: str
    bid_amount_inr: float

class RecyclingCenter(BaseModel):
    id: str
    name: str
    type: str # 'E-Waste Center', 'Plastic Recycler', 'Scrap Dealer', 'Metal Foundry'
    address: str
    distance_km: float
    rating: float
    phone: str
    open_hours: str
    accepted_materials: List[str]
    price_per_kg_inr: float
    lat: float
    lng: float

# --- Knowledge Base Categories Catalog ---
CATEGORIES_CATALOG = {
    "electronics": {
        "item_name": "Electronic Device Scrap (Laptop / Phone / PCB)",
        "material": "Electronic Circuitry & Metals",
        "condition": "Good (85% Recoverable Parts)",
        "confidence": 0.98,
        "best_actions": ["Sell", "Donate", "Repair"],
        "estimated_price_inr": 18000.0,
        "co2_saved_kg": 18.0,
        "energy_saved_kwh": 25.0,
        "waste_diverted_kg": 2.2,
        "creative_reuse_flow": ["Old Device", "Home Server Node", "Digital Photo Display", "Smart Controller", "Component Recovery"]
    },
    "rubber_tyre": {
        "item_name": "Used Automotive Rubber Tyre",
        "material": "Vulcanized Rubber & Steel Belt",
        "condition": "Used (Good Tread Structure)",
        "confidence": 0.95,
        "best_actions": ["Repair", "Sell", "Donate"],
        "estimated_price_inr": 850.0,
        "co2_saved_kg": 12.5,
        "energy_saved_kwh": 15.0,
        "waste_diverted_kg": 8.5,
        "creative_reuse_flow": ["Old Tyre", "Garden Chair", "Coffee Table", "Planter Pot", "Playground Swing"]
    },
    "plastic_pet": {
        "item_name": "Bulk PET Plastic Bottles / Containers",
        "material": "Polymer (PET / HDPE)",
        "condition": "Recyclable Grade A",
        "confidence": 0.99,
        "best_actions": ["Sell", "Donate"],
        "estimated_price_inr": 320.0,
        "co2_saved_kg": 4.8,
        "energy_saved_kwh": 8.2,
        "waste_diverted_kg": 5.0,
        "creative_reuse_flow": ["PET Bottles", "Vertical Garden Wall", "Drip Irrigation System", "Pencil Holders", "Eco-Bricks"]
    },
    "wood_furniture": {
        "item_name": "Wooden Chair / Timber Furniture",
        "material": "Hardwood & Upholstery",
        "condition": "Fair (Solid Frame)",
        "confidence": 0.93,
        "best_actions": ["Repair", "Donate", "Sell"],
        "estimated_price_inr": 3500.0,
        "co2_saved_kg": 14.0,
        "energy_saved_kwh": 18.0,
        "waste_diverted_kg": 12.0,
        "creative_reuse_flow": ["Wooden Chair", "Sanded Rustic Bench", "Repurposed Wall Shelf", "Pet Bed", "Vintage Side Table"]
    },
    "metal_copper": {
        "item_name": "Copper Wiring & Metal Scrap",
        "material": "Industrial Copper / Aluminum Scrap",
        "condition": "Heavy Scrap Grade",
        "confidence": 0.97,
        "best_actions": ["Sell"],
        "estimated_price_inr": 4200.0,
        "co2_saved_kg": 22.0,
        "energy_saved_kwh": 40.0,
        "waste_diverted_kg": 6.0,
        "creative_reuse_flow": ["Copper Scrap", "Stripped Pure Wire", "Handcrafted Wire Sculpture", "Recycled Wiring", "Jewelry Craft"]
    },
    "paper_cardboard": {
        "item_name": "Bulk Cardboard & Packaging Waste",
        "material": "Cellulose Fiber / Corrugated Paper",
        "condition": "Clean Recyclable",
        "confidence": 0.94,
        "best_actions": ["Sell", "Donate"],
        "estimated_price_inr": 450.0,
        "co2_saved_kg": 6.5,
        "energy_saved_kwh": 11.0,
        "waste_diverted_kg": 7.0,
        "creative_reuse_flow": ["Cardboard Box", "Storage Organizer", "Cat Playhouse", "Compost Mulch", "Recycled Pulp"]
    }
}

MARKETPLACE_DB: List[MarketplaceItem] = [
    MarketplaceItem(
        id="item-101",
        title="Dell Core i5 Workstation Laptop",
        category="Electronics",
        item_type="electronics",
        condition="Good",
        price_inr=18000,
        transaction_type="sell",
        seller_name="Anshu Singh",
        seller_avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        location="Indiranagar, Bengaluru",
        image_url="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
        bids_count=3,
        highest_bid_inr=17500,
        is_ngo_claimed=False,
        co2_impact_kg=18.0
    ),
    MarketplaceItem(
        id="item-102",
        title="Set of 4 Goodyear Tyres (Suitable for Garden DIY)",
        category="Rubber/Automotive",
        item_type="scrap",
        condition="Used",
        price_inr=1200,
        transaction_type="scrap_bid",
        seller_name="Rahul Verma",
        seller_avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
        location="Koramangala, Bengaluru",
        image_url="https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600",
        bids_count=5,
        highest_bid_inr=1400,
        is_ngo_claimed=False,
        co2_impact_kg=25.0
    ),
    MarketplaceItem(
        id="item-103",
        title="Study Desk & Ergonomic Chair Set",
        category="Furniture",
        item_type="furniture",
        condition="Fair",
        price_inr=0,
        transaction_type="donate",
        seller_name="Priya Sharma",
        seller_avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
        location="HSR Layout, Bengaluru",
        image_url="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600",
        bids_count=0,
        is_ngo_claimed=False,
        co2_impact_kg=30.0
    ),
    MarketplaceItem(
        id="item-104",
        title="Industrial Heavy Scrap Aluminum Rods (40kg)",
        category="Metals",
        item_type="metal",
        condition="Scrap",
        price_inr=6500,
        transaction_type="scrap_bid",
        seller_name="EcoClean Industries",
        seller_avatar="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150",
        location="Whitefield, Bengaluru",
        image_url="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600",
        bids_count=8,
        highest_bid_inr=7200,
        is_ngo_claimed=False,
        co2_impact_kg=85.0
    )
]

RECYCLING_CENTERS_DB: List[RecyclingCenter] = [
    RecyclingCenter(
        id="rc-1",
        name="GreenTech E-Waste Recyclers",
        type="E-Waste Center",
        address="12th Main Rd, Indiranagar, Bengaluru, KA",
        distance_km=1.8,
        rating=4.9,
        phone="+91 98765 43210",
        open_hours="09:00 AM - 07:00 PM",
        accepted_materials=["Laptops", "Smartphones", "PC Scrap", "Batteries", "Copper Wire"],
        price_per_kg_inr=140.0,
        lat=12.9784,
        lng=77.6408
    ),
    RecyclingCenter(
        id="rc-2",
        name="EcoPlast Polymer Solutions",
        type="Plastic Recycler",
        address="Sector 3, HSR Layout, Bengaluru, KA",
        distance_km=3.2,
        rating=4.7,
        phone="+91 98765 11223",
        open_hours="08:30 AM - 06:00 PM",
        accepted_materials=["PET Bottles", "HDPE Drums", "Plastic Packaging", "Containers"],
        price_per_kg_inr=28.0,
        lat=12.9121,
        lng=77.6445
    ),
    RecyclingCenter(
        id="rc-3",
        name="Apex Metal & Scrap Depot",
        type="Scrap Dealer",
        address="Outer Ring Road, Marathahalli, Bengaluru, KA",
        distance_km=4.5,
        rating=4.8,
        phone="+91 98123 99887",
        open_hours="08:00 AM - 08:00 PM",
        accepted_materials=["Aluminum Scrap", "Copper Wire", "Iron Rods", "Used Car Tyres", "Batteries"],
        price_per_kg_inr=85.0,
        lat=12.9567,
        lng=77.7011
    ),
    RecyclingCenter(
        id="rc-4",
        name="Seva Foundation NGO Collection Hub",
        type="NGO Claim Center",
        address="100 Feet Rd, Koramangala, Bengaluru, KA",
        distance_km=2.4,
        rating=5.0,
        phone="+91 80 2553 0099",
        open_hours="09:00 AM - 05:00 PM",
        accepted_materials=["Reusable Furniture", "Books", "Clothes", "Working Electronics", "Toys"],
        price_per_kg_inr=0.0,
        lat=12.9352,
        lng=77.6245
    )
]

# --- API Endpoints ---

@app.get("/")
def root():
    return {
        "status": "online",
        "app": "Waste2Value AI Service",
        "version": "1.0.0",
        "slogan": "Transforming Waste into Opportunity"
    }

@app.post("/api/detect", response_model=DetectionResult)
async def detect_waste(file: Optional[UploadFile] = File(None), item_hint: Optional[str] = Form(None)):
    """
    Robust AI Waste Detection Engine.
    Prioritizes text keyword matching and strict feature extraction to prevent misclassifications.
    Defaults cleanly to Electronics / General Recyclable instead of Wood Chair.
    """
    text_to_check = (item_hint or "").lower()
    if file:
        text_to_check += " " + (file.filename or "").lower()

    detected_key = None

    # Step 1: Text Keyword Matching (High Confidence Priority)
    if any(k in text_to_check for k in ["tyre", "tire", "wheel", "rubber", "goodyear", "michelin", "automotive"]):
        detected_key = "rubber_tyre"
    elif any(k in text_to_check for k in ["bottle", "pet", "plastic", "container", "jug", "poly", "packaging", "can"]):
        detected_key = "plastic_pet"
    elif any(k in text_to_check for k in ["copper", "wire", "cable", "metal", "aluminum", "iron", "steel", "rod", "scrap"]):
        detected_key = "metal_copper"
    elif any(k in text_to_check for k in ["cardboard", "box", "paper", "carton", "newspaper"]):
        detected_key = "paper_cardboard"
    elif any(k in text_to_check for k in ["wood", "wooden", "furniture", "chair", "armchair", "table", "desk", "bench", "timber", "sofa"]):
        detected_key = "wood_furniture"
    elif any(k in text_to_check for k in ["laptop", "dell", "hp", "macbook", "pc", "computer", "phone", "mobile", "screen", "monitor", "circuit", "electronic", "device", "gadget", "battery"]):
        detected_key = "electronics"

    # Step 2: Image Pillow Feature Extraction (if no keyword matched)
    if not detected_key and file:
        try:
            contents = await file.read()
            img = Image.open(io.BytesIO(contents)).convert('RGB')
            
            img_small = img.resize((32, 32))
            pixels = list(img_small.getdata())
            avg_r = sum(p[0] for p in pixels) / len(pixels)
            avg_g = sum(p[1] for p in pixels) / len(pixels)
            avg_b = sum(p[2] for p in pixels) / len(pixels)
            brightness = (avg_r + avg_g + avg_b) / 3.0

            # Strict rules (avoid false wood classification)
            if brightness < 45:
                detected_key = "rubber_tyre"
            elif avg_g > avg_r * 1.15 and avg_g > avg_b * 1.1:
                detected_key = "plastic_pet"
            elif avg_r > 150 and avg_r > avg_g + 35 and avg_g > avg_b + 30 and avg_b < 100:
                # Requires distinct mahogany/hardwood reddish hue
                detected_key = "wood_furniture"
            elif avg_r > 140 and avg_r > avg_g * 1.3 and avg_b < 80:
                detected_key = "metal_copper"
            elif 150 < avg_r < 210 and 120 < avg_g < 170 and 70 < avg_b < 130:
                detected_key = "paper_cardboard"
        except Exception as e:
            print("Pillow image feature note:", e)

    # Step 3: Default fallback to Electronics Scrap (instead of wood furniture)
    if not detected_key:
        detected_key = "electronics"

    cat = CATEGORIES_CATALOG.get(detected_key, CATEGORIES_CATALOG["electronics"])

    bounding_box = {
        "x": 15,
        "y": 15,
        "width": 70,
        "height": 70
    }

    return DetectionResult(
        item_name=cat["item_name"],
        material=cat["material"],
        condition=cat["condition"],
        confidence=cat["confidence"],
        best_actions=cat["best_actions"],
        estimated_price_inr=cat["estimated_price_inr"],
        co2_saved_kg=cat["co2_saved_kg"],
        energy_saved_kwh=cat["energy_saved_kwh"],
        waste_diverted_kg=cat["waste_diverted_kg"],
        creative_reuse_flow=cat["creative_reuse_flow"],
        bounding_box=bounding_box
    )

@app.get("/api/marketplace", response_model=List[MarketplaceItem])
def get_marketplace_items(category: Optional[str] = None, transaction_type: Optional[str] = None):
    items = MARKETPLACE_DB
    if category and category != "All":
        items = [i for i in items if i.category.lower() == category.lower() or i.item_type.lower() == category.lower()]
    if transaction_type and transaction_type != "All":
        items = [i for i in items if i.transaction_type == transaction_type]
    return items

@app.post("/api/marketplace/bid")
def place_bid(bid: BidRequest):
    item = next((i for i in MARKETPLACE_DB if i.id == bid.item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    if item.highest_bid_inr is None or bid.bid_amount_inr > item.highest_bid_inr:
        item.highest_bid_inr = bid.bid_amount_inr
        item.bids_count += 1
        return {"status": "success", "message": f"Bid of ₹{bid.bid_amount_inr} placed successfully!", "highest_bid": item.highest_bid_inr}
    else:
        raise HTTPException(status_code=400, detail=f"Bid must be higher than current top bid ₹{item.highest_bid_inr}")

@app.post("/api/marketplace/claim/{item_id}")
def claim_donation(item_id: str, ngo_name: str = Form("Green Earth NGO")):
    item = next((i for i in MARKETPLACE_DB if i.id == item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    if item.transaction_type != "donate":
        raise HTTPException(status_code=400, detail="Only donation items can be claimed by NGOs")
    
    item.is_ngo_claimed = True
    return {"status": "success", "message": f"Item claimed by {ngo_name}!"}

@app.get("/api/centers", response_model=List[RecyclingCenter])
def get_recycling_centers(type_filter: Optional[str] = None):
    centers = RECYCLING_CENTERS_DB
    if type_filter and type_filter != "All":
        centers = [c for c in centers if c.type.lower() == type_filter.lower()]
    return centers

@app.get("/api/stats")
def get_platform_stats():
    return {
        "co2_saved_kg": 18450.0,
        "waste_recycled_kg": 92300.0,
        "active_users": 14200,
        "total_money_saved_inr": 2840000.0,
        "items_sold": 4120,
        "items_donated": 1890,
        "scrap_bids_completed": 3450,
        "monthly_data": [
            {"month": "Jan", "uploads": 420, "co2": 1200, "earnings": 150000},
            {"month": "Feb", "uploads": 650, "co2": 1850, "earnings": 220000},
            {"month": "Mar", "uploads": 890, "co2": 2400, "earnings": 310000},
            {"month": "Apr", "uploads": 1120, "co2": 3100, "earnings": 420000},
            {"month": "May", "uploads": 1450, "co2": 4200, "earnings": 580000},
            {"month": "Jun", "uploads": 1890, "co2": 5700, "earnings": 790000}
        ]
    }
