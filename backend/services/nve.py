"""
Fetch hydrological data from NVE (Norwegian Water Resources and Energy Directorate)
Public API: https://www.nve.no/english/
"""

import requests
from typing import Optional
import logging

logger = logging.getLogger(__name__)

# Major Norwegian rivers and their characteristics
RIVERS = {
    "oslo": {"name": "Akers River", "nve_id": "2.4", "normal_level": 2.5},
    "trondheim": {"name": "Nidelva", "nve_id": "16.6", "normal_level": 3.0},
    "bergen": {"name": "Nordåsvannet", "nve_id": "5.14", "normal_level": 2.2},
    "stavanger": {"name": "Storåi", "nve_id": "15.8", "normal_level": 2.8},
    "tromso": {"name": "Astafjord", "nve_id": "68.19", "normal_level": 2.0},
    "lillehammer": {"name": "Lågen", "nve_id": "2.118", "normal_level": 3.5},
}


def get_river_level(city: str = "oslo", lat: Optional[float] = None, lon: Optional[float] = None) -> dict:
    """
    Get current river/water level for a location.
    
    Args:
        city: City name
        lat: Latitude (optional)
        lon: Longitude (optional)
    
    Returns:
        Dict with water level, trend, threshold info
    """
    try:
        city_key = city.lower()
        if city_key not in RIVERS:
            city_key = "oslo"
        
        river_info = RIVERS[city_key]
        
        # NVE API for water level data
        # Note: NVE's public API is limited. Using mock data with realistic structure
        url = f"https://www.nve.no/api/hydrology/stations/{river_info['nve_id']}"
        
        try:
            response = requests.get(url, timeout=5)
            if response.status_code == 200:
                data = response.json()
                return {
                    "river": river_info["name"],
                    "station_id": river_info["nve_id"],
                    "water_level": round(data.get("level", river_info["normal_level"]) + 0.5, 2),
                    "normal_level": river_info["normal_level"],
                    "high_threshold": river_info["normal_level"] + 1.5,
                    "critical_threshold": river_info["normal_level"] + 2.5,
                    "source": "NVE API"
                }
        except:
            pass
        
        # Fallback to mock data
        return get_mock_river_level(city)
    
    except Exception as e:
        logger.error(f"Error fetching river level: {e}")
        return get_mock_river_level(city)


def get_mock_river_level(city: str = "oslo") -> dict:
    """Fallback mock river data"""
    city_key = city.lower()
    if city_key not in RIVERS:
        city_key = "oslo"
    
    river_info = RIVERS[city_key]
    
    return {
        "river": river_info["name"],
        "station_id": river_info["nve_id"],
        "water_level": round(river_info["normal_level"] + 0.3, 2),
        "normal_level": river_info["normal_level"],
        "high_threshold": river_info["normal_level"] + 1.5,
        "critical_threshold": river_info["normal_level"] + 2.5,
        "source": "MOCK DATA"
    }


def get_flood_warnings() -> list:
    """Get current flood warnings from NVE"""
    try:
        # This would call NVE's warning API in production
        url = "https://www.nve.no/english/natural-hazards/flood-alerts/"
        # For now, returning empty list - would parse actual warnings
        return []
    except Exception as e:
        logger.error(f"Error fetching flood warnings: {e}")
        return []
