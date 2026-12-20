import os
import pandas as pd
from typing import List, Dict, Any, Optional

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATASETS_DIR = os.path.join(BASE_DIR, "datasets")

# Country normalization map
COUNTRY_ALIASES = {
    "usa": "USA",
    "united states": "USA",
    "united states of america": "USA",
    "us": "USA",
    "uk": "UK",
    "united kingdom": "UK",
    "great britain": "UK",
    "england": "UK",
    "canada": "Canada",
    "australia": "Australia",
    "germany": "Germany",
    "deutschland": "Germany",
    "india": "India",
    "france": "France",
    "japan": "Japan",
    "singapore": "Singapore"
}

def normalize_country(name: Optional[str]) -> str:
    if not name:
        return "Unknown"
    cleaned = str(name).strip().lower()
    return COUNTRY_ALIASES.get(cleaned, str(name).strip())

class DataLoader:
    _instance = None

    def __init__(self):
        self.edu_df: Optional[pd.DataFrame] = None
        self.qs_df: Optional[pd.DataFrame] = None
        self.cities_df: Optional[pd.DataFrame] = None
        self.crime_df: Optional[pd.DataFrame] = None
        self.happiness_df: Optional[pd.DataFrame] = None
        self.tuition_df: Optional[pd.DataFrame] = None
        self.abroad_df: Optional[pd.DataFrame] = None
        self.load_all()

    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    def load_all(self):
        # 1. International Education Costs
        p_edu = os.path.join(DATASETS_DIR, "International_Education_Costs.csv")
        if os.path.exists(p_edu):
            self.edu_df = pd.read_csv(p_edu)
            self.edu_df["Normalized_Country"] = self.edu_df["Country"].apply(normalize_country)
        
        # 2. QS World Rankings 2025
        p_qs = os.path.join(DATASETS_DIR, "qs-world-rankings-2025.csv")
        if os.path.exists(p_qs):
            self.qs_df = pd.read_csv(p_qs)
        
        # 3. Cities1 (Air Quality & Water Pollution)
        p_cities = os.path.join(DATASETS_DIR, "Cities1.csv")
        if os.path.exists(p_cities):
            self.cities_df = pd.read_csv(p_cities)
            for col in self.cities_df.columns:
                if self.cities_df[col].dtype == object:
                    self.cities_df[col] = self.cities_df[col].astype(str).str.strip().str.strip('"').str.strip("'")
            self.cities_df["Normalized_Country"] = self.cities_df["Country"].apply(normalize_country)

        # 4. World Crime Index
        p_crime = os.path.join(DATASETS_DIR, "World Crime Index .csv")
        if os.path.exists(p_crime):
            self.crime_df = pd.read_csv(p_crime)
            for col in self.crime_df.columns:
                if self.crime_df[col].dtype == object:
                    self.crime_df[col] = self.crime_df[col].astype(str).str.strip().str.strip('"')

        # 5. Happiness
        p_hap = os.path.join(DATASETS_DIR, "happiness.csv")
        if os.path.exists(p_hap):
            self.happiness_df = pd.read_csv(p_hap)
            self.happiness_df["Normalized_Country"] = self.happiness_df["Countries"].apply(normalize_country)

        # 6. Tuition fees 50 countries
        p_tui = os.path.join(DATASETS_DIR, "tuition_fees_50_countries.csv")
        if os.path.exists(p_tui):
            self.tuition_df = pd.read_csv(p_tui)
            self.tuition_df["Normalized_Country"] = self.tuition_df["Country"].apply(normalize_country)

        # 7. abroad - Sheet1
        p_abroad = os.path.join(DATASETS_DIR, "abroad  - Sheet1.csv")
        if os.path.exists(p_abroad):
            self.abroad_df = pd.read_csv(p_abroad)

    def get_countries(self) -> List[Dict[str, Any]]:
        """Returns normalized list of available countries with summary metadata."""
        countries = [
            {
                "id": "USA",
                "name": "United States of America",
                "code": "US",
                "flag": "🇺🇸",
                "available_in_demo": True,
                "currency": "USD",
                "currency_symbol": "$",
                "description": "Leading global study destination with top-tier research institutions, tech innovation hubs, and diverse campuses."
            },
            {
                "id": "UK",
                "name": "United Kingdom",
                "code": "GB",
                "flag": "🇬🇧",
                "available_in_demo": True,
                "currency": "GBP",
                "currency_symbol": "£",
                "description": "Historic universities offering intensive 1-2 year degrees with global recognition and post-study graduate routes."
            },
            {
                "id": "Canada",
                "name": "Canada",
                "code": "CA",
                "flag": "🇨🇦",
                "available_in_demo": True,
                "currency": "CAD",
                "currency_symbol": "C$",
                "description": "Welcoming international student ecosystem with strong post-graduation work permit opportunities."
            },
            {
                "id": "Australia",
                "name": "Australia",
                "code": "AU",
                "flag": "🇦🇺",
                "available_in_demo": True,
                "currency": "AUD",
                "currency_symbol": "A$",
                "description": "High quality of life, group of eight universities, and strong post-study work rights."
            },
            {
                "id": "Germany",
                "name": "Germany",
                "code": "DE",
                "flag": "🇩🇪",
                "available_in_demo": True,
                "currency": "EUR",
                "currency_symbol": "€",
                "description": "European tech powerhouse with tuition-free/low-cost public universities and robust industrial ties."
            }
        ]

        # Enrich with tuition_df and happiness_df
        for c in countries:
            cid = c["id"]
            if self.tuition_df is not None:
                match = self.tuition_df[self.tuition_df["Normalized_Country"] == cid]
                if not match.empty:
                    row = match.iloc[0]
                    c["avg_tuition_usd"] = float(row.get("Average Tuition Fee (USD)", 0))
                    c["cost_of_living_index"] = float(row.get("Cost of Living Index", 0))
                    c["scholarship_availability"] = float(row.get("Scholarship Availability (%)", 0))
                    c["public_universities_count"] = int(row.get("No. of Public Universities", 0))
                    c["private_universities_count"] = int(row.get("No. of Private Universities", 0))

            if self.happiness_df is not None:
                h_match = self.happiness_df[self.happiness_df["Normalized_Country"] == cid]
                if not h_match.empty:
                    h_row = h_match.iloc[0]
                    c["happiness_score"] = float(h_row.get("Happiness index, 2022", 0))
                    c["happiness_rank"] = int(h_row.get("Global rank", 0))

        return countries

    def get_categories(self, country: str = "USA") -> List[Dict[str, Any]]:
        """Returns course categories available in the dataset."""
        categories = [
            {
                "id": "computer_science",
                "name": "Computer Science",
                "icon": "Code",
                "description": "Software Systems, Algorithms, Artificial Intelligence, and Cloud Computing",
                "available": True,
                "demo_focus": True
            },
            {
                "id": "data_science",
                "name": "Data Science & Analytics",
                "icon": "BarChart3",
                "description": "Machine Learning, Big Data Infrastructure, and Statistical Modeling",
                "available": True,
                "demo_focus": False
            },
            {
                "id": "computer_engineering",
                "name": "Computer Engineering & Robotics",
                "icon": "Cpu",
                "description": "Hardware-Software Integration, Robotics, and Embedded Systems",
                "available": True,
                "demo_focus": False
            },
            {
                "id": "business_analytics",
                "name": "Business & Management",
                "icon": "Briefcase",
                "description": "Business Administration, Information Systems, and Tech Management",
                "available": True,
                "demo_focus": False
            }
        ]
        return categories

    def get_universities(self, country: str = "USA", category: str = "computer_science") -> List[Dict[str, Any]]:
        """Finds matching universities from International_Education_Costs and enriches with QS Rankings."""
        norm_country = normalize_country(country)
        results = []

        if self.edu_df is None:
            return results

        # Filter by normalized country
        country_mask = self.edu_df["Normalized_Country"] == norm_country
        filtered_edu = self.edu_df[country_mask].copy()

        # Category keyword mapping
        prog_keywords = {
            "computer_science": ["computer science", "software", "artificial intelligence"],
            "data_science": ["data science", "data analytics", "machine learning"],
            "computer_engineering": ["computer engineering", "robotics"],
            "business_analytics": ["business", "management", "mba"]
        }.get(category, ["computer science"])

        def matches_prog(prog_name):
            p = str(prog_name).lower()
            return any(k in p for k in prog_keywords)

        prog_mask = filtered_edu["Program"].apply(matches_prog)
        subset = filtered_edu[prog_mask]

        if subset.empty:
            subset = filtered_edu

        seen_unis = set()
        for _, row in subset.iterrows():
            uni_name = str(row["University"]).strip()
            city_name = str(row["City"]).strip()
            key = f"{uni_name}_{city_name}"
            if key in seen_unis:
                continue
            seen_unis.add(key)

            qs_info = self._lookup_qs_ranking(uni_name)
            city_info = self.get_city_indicators(city_name, norm_country)

            results.append({
                "id": key.replace(" ", "_").lower(),
                "name": uni_name,
                "city": city_name,
                "country": norm_country,
                "program": str(row["Program"]),
                "level": str(row["Level"]),
                "default_duration_years": float(row.get("Duration_Years", 2.0)),
                "annual_tuition_usd": float(row.get("Tuition_USD", 0)),
                "monthly_rent_usd": float(row.get("Rent_USD", 0)),
                "living_cost_index": float(row.get("Living_Cost_Index", 0)) if pd.notna(row.get("Living_Cost_Index")) else None,
                "visa_fee_usd": float(row.get("Visa_Fee_USD", 160)),
                "annual_insurance_usd": float(row.get("Insurance_USD", 1500)),
                "qs_rank_2025": qs_info.get("rank"),
                "qs_overall_score": qs_info.get("overall_score"),
                "academic_reputation": qs_info.get("academic_reputation"),
                "employer_reputation": qs_info.get("employer_reputation"),
                "air_quality_score": city_info.get("air_quality"),
                "crime_index": city_info.get("crime_index"),
                "safety_index": city_info.get("safety_index")
            })

        def sort_key(item):
            r = item.get("qs_rank_2025")
            if r is None or r == "-" or not str(r).isdigit():
                return 9999
            return int(r)

        results.sort(key=sort_key)
        return results

    def _lookup_qs_ranking(self, uni_name: str) -> Dict[str, Any]:
        if self.qs_df is None:
            return {}
        
        aliases = {
            "MIT": "Massachusetts Institute of Technology",
            "UCLA": "University of California, Los Angeles",
            "UC Berkeley": "University of California, Berkeley",
            "UT Austin": "University of Texas at Austin",
            "Carnegie Mellon": "Carnegie Mellon University",
            "UIUC": "University of Illinois Urbana-Champaign"
        }
        search_target = aliases.get(uni_name, uni_name).lower()

        for _, row in self.qs_df.iterrows():
            inst = str(row["Institution Name"]).lower()
            if search_target in inst or inst in search_target:
                return {
                    "rank": str(row.get("2025 Rank", "-")).strip(),
                    "overall_score": str(row.get("QS Overall Score", "-")).strip(),
                    "academic_reputation": str(row.get("Academic Reputation", "-")).strip(),
                    "employer_reputation": str(row.get("Employer Reputation", "-")).strip(),
                    "sustainability": str(row.get("Sustainability", "-")).strip()
                }
        return {}

    def get_city_indicators(self, city: str, country: str = "USA") -> Dict[str, Any]:
        """Looks up AirQuality, WaterPollution, Crime Index, Safety Index from Cities1.csv and World Crime Index .csv."""
        res = {
            "air_quality": None,
            "water_pollution": None,
            "crime_index": None,
            "safety_index": None,
            "air_quality_source": None,
            "crime_source": None
        }
        city_clean = str(city).strip().lower()

        # 1. Cities1.csv
        if self.cities_df is not None:
            c_mask = self.cities_df["City"].str.lower().str.contains(city_clean, regex=False, na=False)
            matches = self.cities_df[c_mask]
            if not matches.empty:
                norm_c = normalize_country(country)
                country_matches = matches[matches["Normalized_Country"] == norm_c]
                target_row = country_matches.iloc[0] if not country_matches.empty else matches.iloc[0]
                
                try:
                    res["air_quality"] = round(float(target_row["AirQuality"]), 1)
                    res["water_pollution"] = round(float(target_row["WaterPollution"]), 1)
                    res["air_quality_source"] = "Cities1.csv (Dataset Benchmark)"
                except (ValueError, TypeError):
                    pass

        # 2. World Crime Index .csv
        if self.crime_df is not None:
            crime_mask = self.crime_df["City"].str.lower().str.contains(city_clean, regex=False, na=False)
            c_matches = self.crime_df[crime_mask]
            if not c_matches.empty:
                target_crime = c_matches.iloc[0]
                try:
                    res["crime_index"] = round(float(target_crime["Crime Index"]), 1)
                    res["safety_index"] = round(float(target_crime["Safety Index"]), 1)
                    res["crime_source"] = "World Crime Index (Numbeo Benchmark)"
                except (ValueError, TypeError):
                    pass

        return res

    def get_country_happiness(self, country: str = "USA") -> Dict[str, Any]:
        """Returns happiness score and global rank from happiness.csv."""
        norm_c = normalize_country(country)
        if self.happiness_df is not None:
            m = self.happiness_df[self.happiness_df["Normalized_Country"] == norm_c]
            if not m.empty:
                row = m.iloc[0]
                return {
                    "happiness_score": float(row.get("Happiness index, 2022", 0)),
                    "happiness_rank": int(row.get("Global rank", 0)),
                    "data_range": str(row.get("Available data", "2013-2022")),
                    "source": "World Happiness Report (happiness.csv)"
                }
        return {"happiness_score": None, "happiness_rank": None, "source": "Data unavailable"}
