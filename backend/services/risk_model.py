"""
Risk calculation model based on weather and hydrological data.
"""

import logging

logger = logging.getLogger(__name__)


def calculate_risk(
    precipitation_mm: float,
    water_level: float,
    normal_level: float,
    temperature: float = 10.0
) -> dict:
    """
    Calculate flood risk based on multiple factors.
    
    Args:
        precipitation_mm: Current/expected precipitation in mm
        water_level: Current water level in meters
        normal_level: Normal water level baseline
        temperature: Current temperature (affects snow melt)
    
    Returns:
        Dict with risk level, score (0-1), and explanation
    """
    
    score = 0.0
    factors = []
    
    # Factor 1: Precipitation (0-0.4 points)
    if precipitation_mm > 50:
        score += 0.4
        factors.append(f"Very heavy rain: {precipitation_mm}mm")
    elif precipitation_mm > 30:
        score += 0.3
        factors.append(f"Heavy rain: {precipitation_mm}mm")
    elif precipitation_mm > 15:
        score += 0.15
        factors.append(f"Moderate rain: {precipitation_mm}mm")
    elif precipitation_mm > 5:
        score += 0.05
        factors.append(f"Light rain: {precipitation_mm}mm")
    
    # Factor 2: Water level above normal (0-0.35 points)
    level_difference = water_level - normal_level
    if level_difference > 2.5:
        score += 0.35
        factors.append(f"Critical water level: {level_difference:.1f}m above normal")
    elif level_difference > 1.5:
        score += 0.25
        factors.append(f"High water level: {level_difference:.1f}m above normal")
    elif level_difference > 0.5:
        score += 0.1
        factors.append(f"Elevated water level: {level_difference:.1f}m above normal")
    
    # Factor 3: Temperature & snow melt risk (0-0.25 points)
    if temperature > 5 and water_level > normal_level + 0.5:
        score += 0.15
        factors.append(f"Warm temperature with elevated water level - snowmelt risk")
    elif temperature < 0 and precipitation_mm > 30:
        score += 0.1
        factors.append(f"Heavy snow accumulation possible")
    
    # Normalize score to 0-1
    risk_score = min(score / 1.0, 1.0)
    
    # Determine risk level
    if risk_score >= 0.7:
        risk_level = "HIGH"
        emoji = "🔴"
    elif risk_score >= 0.4:
        risk_level = "MEDIUM"
        emoji = "🟡"
    else:
        risk_level = "LOW"
        emoji = "🟢"
    
    return {
        "risk_level": risk_level,
        "emoji": emoji,
        "score": round(risk_score, 2),
        "factors": factors,
        "recommendation": get_recommendation(risk_level)
    }


def get_recommendation(risk_level: str) -> str:
    """Get actionable recommendation based on risk level"""
    recommendations = {
        "HIGH": "⚠️ High flood risk. Avoid low-lying areas near rivers. Monitor local authorities.",
        "MEDIUM": "⚡ Moderate flood risk. Stay alert and monitor weather updates.",
        "LOW": "✅ Low flood risk. Normal conditions."
    }
    return recommendations.get(risk_level, "")
