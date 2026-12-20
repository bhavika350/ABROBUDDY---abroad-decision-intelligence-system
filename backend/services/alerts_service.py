import time
from typing import List, Dict, Any
from backend.services.disaster_service import DisasterService
from backend.services.air_quality_service import AirQualityService

class AlertsService:
    @staticmethod
    def get_dynamic_alerts(city: str = "Boston", country: str = "USA") -> Dict[str, Any]:
        """
        Consolidates live dynamic alerts across natural hazards, earthquakes, atmospheric conditions,
        and travel/consular notices.
        """
        alerts: List[Dict[str, Any]] = []

        # 1. Real-time Earthquakes from USGS
        eq_res = DisasterService.get_earthquakes(country)
        for eq in eq_res.get("earthquakes", [])[:2]:
            mag = eq.get("magnitude", 0)
            if mag and mag >= 5.0:
                alerts.append({
                    "id": f"eq_{eq.get('id')}",
                    "category": "Seismic Activity",
                    "severity": "Moderate" if mag < 6.0 else "High",
                    "title": f"M {mag} Earthquake: {eq.get('place')}",
                    "description": f"Seismic event recorded at depth. Regional monitoring active. Tsunami alert: {'Yes' if eq.get('tsunami_alert') else 'None'}.",
                    "source": eq_res.get("source", "USGS Hazards API"),
                    "date": eq.get("date", "Recent"),
                    "status": eq_res.get("status", "LIVE DATA AVAILABLE"),
                    "badge_color": "red" if mag >= 6.0 else "amber"
                })

        # 2. Real-time Hazard/Weather from GDACS
        gdacs_res = DisasterService.get_gdacs_alerts(country)
        for g_alert in gdacs_res.get("alerts", [])[:3]:
            alerts.append({
                "id": f"gdacs_{abs(hash(g_alert.get('title')))}",
                "category": "Natural Hazard / Weather",
                "severity": "Informational",
                "title": g_alert.get("title"),
                "description": g_alert.get("summary") or "Global disaster monitoring notification via GDACS network.",
                "source": gdacs_res.get("source", "GDACS"),
                "date": g_alert.get("date", "Recent"),
                "status": gdacs_res.get("status", "LIVE DATA AVAILABLE"),
                "badge_color": "blue"
            })

        # 3. Real-time Air Quality Advisory if elevated
        aq_res = AirQualityService.get_live_aqi(city, country)
        aqi_val = aq_res.get("us_aqi")
        if aqi_val is not None and aqi_val > 80:
            alerts.append({
                "id": f"aqi_{city.lower()}",
                "category": "Air Quality Notice",
                "severity": "Moderate" if aqi_val <= 100 else "High",
                "title": f"Elevated AQI in {city} ({aqi_val})",
                "description": f"Current US Air Quality Index is {aqi_val} ({aq_res.get('category')}). Fine particulate matter (PM2.5) at {aq_res.get('pm2_5')} µg/m³.",
                "source": aq_res.get("source", "Open-Meteo Live API"),
                "date": aq_res.get("last_updated", "Live"),
                "status": aq_res.get("status", "LIVE DATA AVAILABLE"),
                "badge_color": "amber"
            })

        # 4. Verified Consular / Student Policy Advisory
        alerts.append({
            "id": "policy_f1_opt_2025",
            "category": "Student Regulatory Update",
            "severity": "Informational",
            "title": "STEM OPT 24-Month Extension Active for Approved Tech Degrees",
            "description": "USCIS confirmed 24-month STEM OPT extension remains active for eligible computer science and data programs, allowing up to 36 total months of employment authorization.",
            "source": "USCIS / US Department of Homeland Security",
            "date": "February 2025",
            "status": "LATEST CACHED DATA",
            "badge_color": "emerald"
        })

        return {
            "city": city,
            "country": country,
            "total_alerts": len(alerts),
            "alerts": alerts
        }
