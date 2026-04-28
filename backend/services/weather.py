"""
Fetch weather data from Meteorologisk Institutt (MET Norway)
Free API: https://api.met.no/
"""

import requests
from typing import Optional
import logging

logger = logging.getLogger(__name__)

# Predefined Norwegian cities with coordinates
CITIES = {
    "oslo": {"lat": 59.9139, "lon": 10.7522, "name": "Oslo"},
    "trondheim": {"lat": 63.4305, "lon": 10.3951, "name": "Trondheim"},
    "bergen": {"lat": 60.3913, "lon": 5.3221, "name": "Bergen"},
    "stavanger": {"lat": 58.9701, "lon": 5.7331, "name": "Stavanger"},
    "tromso": {"lat": 69.6492, "lon": 18.9553, "name": "Tromsø"},
    "lillehammer": {"lat": 61.1239, "lon": 10.4662, "name": "Lillehammer"},
}


def get_weather(city: str = "oslo", lat: Optional[float] = None, lon: Optional[float] = None) -> dict:
    """
    Get current weather for a city or coordinates.
    
    Args:
        city: City name (oslo, trondheim, bergen, etc.)
        lat: Latitude (optional, overrides city)
        lon: Longitude (optional, overrides city)
    
    Returns:
        Dict with temperature, precipitation, wind, etc.
    """
    try:
        # Use custom coordinates if provided, otherwise use predefined city
        if lat and lon:
            coords = {"lat": lat, "lon": lon}
            city_name = f"{lat:.2f}, {lon:.2f}"
        elif city.lower() in CITIES:
            coords = {k: v for k, v in CITIES[city.lower()].items() if k != "name"}
            city_name = CITIES[city.lower()]["name"]
        else:
            # Fallback to Oslo
            coords = CITIES["oslo"]
            city_name = "Oslo"

        # MET Norway API endpoint - no API key required
        url = "https://api.met.no/weatherapi/locationforecast/2.0/compact"
        params = {
            "lat": coords["lat"],
            "lon": coords["lon"],
        }
        
        headers = {"User-Agent": "FloodRiskNorway/1.0"}
        
        response = requests.get(url, params=params, headers=headers, timeout=5)
        response.raise_for_status()
        
        data = response.json()
        
        # Extract relevant weather data
        if "properties" in data and "timeseries" in data["properties"]:
            timeseries = data["properties"]["timeseries"]
            if timeseries:
                current = timeseries[0]["data"]["instant"]["details"]
                next_1h = timeseries[0]["data"].get("next_1_hours", {}).get("details", {})
                
                return {
                    "city": city_name,
                    "lat": coords["lat"],
                    "lon": coords["lon"],
                    "temperature": round(current.get("air_temperature", 0), 1),
                    "humidity": round(current.get("relative_humidity", 0), 1),
                    "wind_speed": round(current.get("wind_speed", 0), 1),
                    "precipitation": round(next_1h.get("precipitation_amount", 0), 1),
                    "source": "MET Norway API"
                }
    
    except Exception as e:
        logger.error(f"Error fetching weather: {e}")
        return get_mock_weather(city)


def get_mock_weather(city: str = "oslo") -> dict:
    """Fallback mock data for testing"""
    if city.lower() in CITIES:
        coords = CITIES[city.lower()]
        city_name = coords["name"]
        lat, lon = coords["lat"], coords["lon"]
    else:
        city_name = "Oslo"
        lat, lon = 59.9139, 10.7522
    
    return {
        "city": city_name,
        "lat": lat,
        "lon": lon,
        "temperature": 12.5,
        "humidity": 65.0,
        "wind_speed": 8.2,
        "precipitation": 5.0,
        "source": "MOCK DATA"
    }
