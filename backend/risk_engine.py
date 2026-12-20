from typing import Dict, Any
from backend.services.disaster_service import DisasterService
from backend.services.air_quality_service import AirQualityService
from backend.data_loader import DataLoader

class RiskEngine:
    @staticmethod
    def assess_country_risk(city: str = "Boston", country: str = "USA") -> Dict[str, Any]:
        """
        Evaluates country risk across political stability, conflict indicators,
        natural hazards (USGS + GDACS live feeds), and environmental conditions.
        Distinguishes clearly between static benchmarks and live dynamic feeds.
        """
        # 1. Live Earthquake data
        usgs_feed = DisasterService.get_earthquakes(country)
        
        # 2. Live Natural Disasters (GDACS)
        gdacs_feed = DisasterService.get_gdacs_alerts(country)
        
        # 3. Live Atmospheric/Air Quality (Open-Meteo)
        air_feed = AirQualityService.get_live_aqi(city, country)

        # 4. City-level Dataset Indicators
        dl = DataLoader.get_instance()
        city_ind = dl.get_city_indicators(city, country)

        # 5. Geopolitical / Conflict / Stability Benchmark
        stability_info = {
            "political_stability": "High (Stable Democratic Institutions)",
            "conflict_status": "No Domestic Armed Conflict / Low Conflict Zone Risk",
            "travel_advisory_level": "Level 1: Exercise Normal Precautions",
            "aviation_status": "Open & Normal Operations across US Hubs",
            "source": "U.S. Department of State & Global Peace Index Benchmark",
            "nature": "Static Benchmark"
        }

        return {
            "country": country,
            "city": city,
            "geopolitical_stability": stability_info,
            "natural_disasters": {
                "earthquakes": usgs_feed,
                "global_hazards": gdacs_feed
            },
            "environmental_conditions": {
                "live_air_quality": air_feed,
                "dataset_air_quality": city_ind.get("air_quality"),
                "dataset_water_pollution": city_ind.get("water_pollution"),
                "dataset_source": city_ind.get("air_quality_source", "Cities1.csv")
            },
            "security_indicators": {
                "crime_index": city_ind.get("crime_index"),
                "safety_index": city_ind.get("safety_index"),
                "source": city_ind.get("crime_source", "World Crime Index")
            }
        }
