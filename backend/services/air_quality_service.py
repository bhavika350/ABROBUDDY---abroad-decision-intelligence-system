import urllib.request
import json
import time
from typing import Dict, Any

CITY_COORDINATES = {
    "boston": {"lat": 42.3601, "lon": -71.0589, "state": "MA"},
    "cambridge": {"lat": 42.3736, "lon": -71.1097, "state": "MA"},
    "austin": {"lat": 30.2672, "lon": -97.7431, "state": "TX"},
    "los angeles": {"lat": 34.0522, "lon": -118.2437, "state": "CA"},
    "stanford": {"lat": 37.4275, "lon": -122.1697, "state": "CA"},
    "san francisco": {"lat": 37.7749, "lon": -122.4194, "state": "CA"},
    "pittsburgh": {"lat": 40.4406, "lon": -79.9959, "state": "PA"},
    "new york": {"lat": 40.7128, "lon": -74.0060, "state": "NY"},
    "seattle": {"lat": 47.6062, "lon": -122.3321, "state": "WA"},
    "chicago": {"lat": 41.8781, "lon": -87.6298, "state": "IL"},
    "raleigh": {"lat": 35.7796, "lon": -78.6382, "state": "NC"},
    "atlanta": {"lat": 33.7490, "lon": -84.3880, "state": "GA"},
    "philadelphia": {"lat": 39.9526, "lon": -75.1652, "state": "PA"},
    "london": {"lat": 51.5074, "lon": -0.1278, "state": "UK"},
    "toronto": {"lat": 43.6532, "lon": -79.3832, "state": "ON"},
    "melbourne": {"lat": -37.8136, "lon": 144.9631, "state": "VIC"},
    "munich": {"lat": 48.1351, "lon": 11.5820, "state": "BY"}
}

class AirQualityService:
    _cache: Dict[str, Any] = {}

    @classmethod
    def get_live_aqi(cls, city: str, country: str = "USA") -> Dict[str, Any]:
        """Fetches real-time US Air Quality Index (AQI) and PM2.5 from Open-Meteo."""
        c_clean = str(city).strip().lower()
        coords = CITY_COORDINATES.get(c_clean)
        
        # Fallback to Boston coordinates if unknown city
        if not coords:
            # Check partial match
            for k, v in CITY_COORDINATES.items():
                if k in c_clean or c_clean in k:
                    coords = v
                    break
        if not coords:
            coords = {"lat": 40.0, "lon": -100.0, "state": "USA"}

        url = f"https://air-quality-api.open-meteo.com/v1/air-quality?latitude={coords['lat']}&longitude={coords['lon']}&current=us_aqi,pm2_5,pm10"
        
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "AbroBuddy/1.0"})
            with urllib.request.urlopen(req, timeout=4) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                curr = data.get("current", {})
                us_aqi = curr.get("us_aqi")
                pm25 = curr.get("pm2_5")
                pm10 = curr.get("pm10")

                # Categorize AQI
                category = "Good"
                color = "#10b981"
                if us_aqi is not None:
                    if us_aqi <= 50:
                        category = "Good (0-50)"
                        color = "#10b981"
                    elif us_aqi <= 100:
                        category = "Moderate (51-100)"
                        color = "#f59e0b"
                    elif us_aqi <= 150:
                        category = "Unhealthy for Sensitive Groups (101-150)"
                        color = "#f97316"
                    else:
                        category = "Unhealthy (>150)"
                        color = "#ef4444"

                result = {
                    "status": "LIVE DATA AVAILABLE",
                    "city": city,
                    "us_aqi": us_aqi,
                    "pm2_5": pm25,
                    "pm10": pm10,
                    "category": category,
                    "color": color,
                    "source": "Open-Meteo Air Quality Live API (Copernicus / CAMS)",
                    "last_updated": curr.get("time", "Current Observation")
                }
                cls._cache[c_clean] = result
                return result
        except Exception:
            if c_clean in cls._cache:
                cached = cls._cache[c_clean].copy()
                cached["status"] = "LATEST CACHED DATA"
                cached["notice"] = "Live environmental feed unreachable. Showing latest cached observation."
                return cached
            return {
                "status": "DATA UNAVAILABLE",
                "city": city,
                "us_aqi": None,
                "pm2_5": None,
                "category": "Data unavailable",
                "source": "Open-Meteo Air Quality Live API",
                "notice": "Real-time atmospheric API temporarily unreachable."
            }
