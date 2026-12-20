import urllib.request
import json
import xml.etree.ElementTree as ET
import time
from typing import Dict, Any, List

class DisasterService:
    _cached_usgs = None
    _cached_gdacs = None
    _last_usgs_fetch = 0
    _last_gdacs_fetch = 0
    CACHE_TTL = 3600  # 1 hour cache

    @classmethod
    def get_earthquakes(cls, country: str = "USA") -> Dict[str, Any]:
        """Fetches significant/recent earthquake data from USGS GeoJSON API."""
        now = time.time()
        url = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/significant_month.geojson"
        
        # Try live fetch
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "AbroBuddy/1.0"})
            with urllib.request.urlopen(req, timeout=4) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                features = data.get("features", [])
                
                # Filter / format
                formatted = []
                for f in features[:6]:
                    props = f.get("properties", {})
                    mag = props.get("mag")
                    place = props.get("place", "Unknown Location")
                    time_epoch = props.get("time", 0) / 1000.0
                    date_str = time.strftime("%b %d, %Y", time.gmtime(time_epoch))
                    
                    # Highlight if related to region
                    is_us = any(term in place.lower() for term in ["united states", "california", "alaska", "hawaii", "oregon", "washington", "texas", "usa"])
                    
                    formatted.append({
                        "id": f.get("id"),
                        "title": props.get("title"),
                        "magnitude": mag,
                        "place": place,
                        "date": date_str,
                        "detail_url": props.get("url"),
                        "tsunami_alert": bool(props.get("tsunami", 0)),
                        "country_relevance": "USA & North America" if is_us else "Global Monitoring"
                    })
                
                cls._cached_usgs = formatted
                cls._last_usgs_fetch = now
                return {
                    "status": "LIVE DATA AVAILABLE",
                    "source": "USGS Earthquake Hazards Program API",
                    "last_updated": time.strftime("%Y-%m-%d %H:%M:%S UTC", time.gmtime(now)),
                    "earthquakes": formatted
                }
        except Exception as e:
            if cls._cached_usgs:
                return {
                    "status": "LATEST CACHED DATA",
                    "source": "USGS Earthquake Hazards Program API (Offline Cache)",
                    "last_updated": time.strftime("%Y-%m-%d %H:%M:%S UTC", time.gmtime(cls._last_usgs_fetch)),
                    "earthquakes": cls._cached_usgs,
                    "notice": "Live USGS endpoint currently unreachable. Serving latest cached seismic events."
                }
            return {
                "status": "DATA UNAVAILABLE",
                "source": "USGS Earthquake Hazards Program API",
                "last_updated": None,
                "earthquakes": [],
                "notice": "USGS seismic API is temporarily unreachable."
            }

    @classmethod
    def get_gdacs_alerts(cls, country: str = "USA") -> Dict[str, Any]:
        """Fetches active global disaster alerts from GDACS (Global Disaster Alert and Coordination System) RSS."""
        now = time.time()
        url = "https://www.gdacs.org/xml/rss.xml"
        
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "AbroBuddy/1.0"})
            with urllib.request.urlopen(req, timeout=4) as resp:
                xml_content = resp.read()
                root = ET.fromstring(xml_content)
                
                items = []
                channel = root.find("channel")
                if channel is not None:
                    for item in channel.findall("item")[:10]:
                        title = item.findtext("title", "Natural Hazard Alert")
                        desc = item.findtext("description", "")
                        pub_date = item.findtext("pubDate", "")
                        link = item.findtext("link", "https://www.gdacs.org")
                        
                        items.append({
                            "title": title.strip(),
                            "summary": desc.strip()[:180] + ("..." if len(desc) > 180 else ""),
                            "date": pub_date.strip(),
                            "url": link.strip(),
                            "agency": "United Nations / GDACS"
                        })
                
                cls._cached_gdacs = items
                cls._last_gdacs_fetch = now
                return {
                    "status": "LIVE DATA AVAILABLE",
                    "source": "GDACS (UN / European Commission)",
                    "last_updated": time.strftime("%Y-%m-%d %H:%M:%S UTC", time.gmtime(now)),
                    "alerts": items
                }
        except Exception as e:
            if cls._cached_gdacs:
                return {
                    "status": "LATEST CACHED DATA",
                    "source": "GDACS (Offline Cache)",
                    "last_updated": time.strftime("%Y-%m-%d %H:%M:%S UTC", time.gmtime(cls._last_gdacs_fetch)),
                    "alerts": cls._cached_gdacs,
                    "notice": "Live GDACS feed unreachable. Displaying latest verified hazard cache."
                }
            return {
                "status": "DATA UNAVAILABLE",
                "source": "GDACS (Global Disaster Alert and Coordination System)",
                "last_updated": None,
                "alerts": [],
                "notice": "GDACS disaster feed currently offline."
            }
