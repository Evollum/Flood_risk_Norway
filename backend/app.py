"""
FastAPI Backend for Flood Risk Norway
Main application entry point
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import logging

from services.weather import get_weather, CITIES
from services.nve import get_river_level
from services.risk_model import calculate_risk

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Flood Risk Norway API",
    description="Estimates flood risk in Norway based on weather and hydrological data",
    version="0.1.0"
)

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins in development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============ Pydantic Models ============

class RiskResponse(BaseModel):
    location: str
    lat: float
    lon: float
    temperature: float
    precipitation: float
    water_level: float
    normal_level: float
    risk_level: str
    risk_score: float
    risk_emoji: str
    factors: list
    recommendation: str


class LocationList(BaseModel):
    cities: list


# ============ API Endpoints ============

@app.get("/", tags=["info"])
def root():
    """Root endpoint - API info"""
    return {
        "name": "Flood Risk Norway API",
        "version": "0.1.0",
        "description": "Get flood risk estimates for Norwegian locations",
        "endpoints": {
            "risk": "/risk?city=oslo",
            "risk_by_coords": "/risk?lat=59.9139&lon=10.7522",
            "cities": "/cities"
        }
    }


@app.get("/cities", response_model=LocationList, tags=["locations"])
def get_cities():
    """Get list of available cities"""
    city_list = [
        {"name": city_info["name"], "key": key}
        for key, city_info in CITIES.items()
    ]
    return {"cities": city_list}


@app.get("/risk", response_model=RiskResponse, tags=["risk"])
def get_risk(
    city: str = "oslo",
    lat: Optional[float] = None,
    lon: Optional[float] = None
):
    """
    Get flood risk for a location.
    
    Query Parameters:
    - city: City name (oslo, trondheim, bergen, stavanger, tromso, lillehammer)
    - lat: Latitude (alternative to city)
    - lon: Longitude (alternative to city)
    
    Example:
    - /risk?city=trondheim
    - /risk?lat=63.4305&lon=10.3951
    """
    try:
        # Get weather data
        weather = get_weather(city, lat, lon)
        
        # Get river level
        river = get_river_level(city, lat, lon)
        
        # Calculate risk
        risk = calculate_risk(
            precipitation_mm=weather["precipitation"],
            water_level=river["water_level"],
            normal_level=river["normal_level"],
            temperature=weather["temperature"]
        )
        
        return RiskResponse(
            location=weather["city"],
            lat=weather["lat"],
            lon=weather["lon"],
            temperature=weather["temperature"],
            precipitation=weather["precipitation"],
            water_level=river["water_level"],
            normal_level=river["normal_level"],
            risk_level=risk["risk_level"],
            risk_score=risk["score"],
            risk_emoji=risk["emoji"],
            factors=risk["factors"],
            recommendation=risk["recommendation"]
        )
    
    except Exception as e:
        logger.error(f"Error calculating risk: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Error calculating risk: {str(e)}"
        )


@app.get("/risk/all", tags=["risk"])
def get_risk_all():
    """Get risk for all predefined cities"""
    results = []
    for city in CITIES.keys():
        try:
            weather = get_weather(city)
            river = get_river_level(city)
            risk = calculate_risk(
                precipitation_mm=weather["precipitation"],
                water_level=river["water_level"],
                normal_level=river["normal_level"],
                temperature=weather["temperature"]
            )
            
            results.append({
                "city": weather["city"],
                "lat": weather["lat"],
                "lon": weather["lon"],
                "risk_level": risk["risk_level"],
                "risk_score": risk["score"],
                "risk_emoji": risk["emoji"],
                "precipitation": weather["precipitation"],
                "water_level": river["water_level"]
            })
        except Exception as e:
            logger.warning(f"Error processing {city}: {e}")
    
    return {"locations": results}


@app.get("/health", tags=["health"])
def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "version": "0.1.0"}


# ============ Error Handlers ============

@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    """Global exception handler"""
    logger.error(f"Unhandled exception: {exc}")
    return {
        "error": "Internal server error",
        "detail": str(exc)
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
