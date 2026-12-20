import time
from typing import Dict, Any, List

class RelationsService:
    @staticmethod
    def get_india_relations(country: str = "USA") -> Dict[str, Any]:
        """
        Provides verified bilateral relation indicators, official Ministry of External Affairs (MEA)
        briefings, and student mobility advisories between India and destination country.
        Never provides political recommendations.
        """
        if country.upper() in ["USA", "UNITED STATES", "UNITED STATES OF AMERICA"]:
            return {
                "country_pair": "India – United States",
                "overall_status": "Comprehensive Global Strategic Partnership",
                "last_diplomatic_briefing": "March 2025 (MEA Bilateral Brief)",
                "source": "Ministry of External Affairs (MEA), Government of India & U.S. State Department",
                "status_indicator": "LATEST CACHED DATA",
                "key_areas": [
                    {
                        "topic": "Student Mobility & STEM OPT Extension",
                        "summary": "Indian students represent the single largest group of international graduate students in the US. Under current US Department of Homeland Security regulations, F-1 students in approved STEM degrees (including Computer Science and Data Science) qualify for a 24-month OPT extension in addition to the standard 12 months (36 months total post-study work authorization).",
                        "type": "Educational Mobility & Regulatory Framework",
                        "source": "USCIS / US Dept of Homeland Security & MEA Consular Division",
                        "date_updated": "February 2025",
                        "nature": "Static / Regulatory Benchmark"
                    },
                    {
                        "topic": "India-US iCET (Critical and Emerging Technologies)",
                        "summary": "The bilateral Initiative on Critical and Emerging Technologies (iCET) facilitates joint research partnerships between US universities (including MIT, Stanford, UT Austin) and Indian institutions in Artificial Intelligence, Quantum Computing, and Advanced Semiconductor design.",
                        "type": "Academic & Scientific Research Collaboration",
                        "source": "Joint White House & Prime Minister's Office (PMO) Communiqué",
                        "date_updated": "January 2025",
                        "nature": "Strategic Research Partnership"
                    },
                    {
                        "topic": "Consular Support & Student Welfare Cell",
                        "summary": "The Embassy of India in Washington D.C. and five Consulates General (New York, San Francisco, Chicago, Houston, Atlanta, Seattle) operate dedicated Student Consular Wings, 24x7 emergency helplines, and the MADAD grievance registration portal for Indian students abroad.",
                        "type": "Consular Welfare & Emergency Assistance",
                        "source": "Embassy of India, Washington D.C. Consular Services",
                        "date_updated": "Active / Continuous 2025",
                        "nature": "Official Consular Support"
                    },
                    {
                        "topic": "Visa Processing Timelines & Priority Windows",
                        "summary": "US Consular Mission in India conducts dedicated 'Student Visa Day' operations during May–July peak intake cycles. First-time F-1 applicants receive expedited interview scheduling windows across Delhi, Mumbai, Chennai, Hyderabad, and Kolkata posts.",
                        "type": "Visa Operations & Consular Timing",
                        "source": "U.S. Embassy & Consulates in India Official Releases",
                        "date_updated": "March 2025",
                        "nature": "Operational Directive"
                    }
                ],
                "bilateral_indicators": {
                    "diplomatic_relationship_tier": "Comprehensive Global Strategic",
                    "consular_presence_in_us": "Embassy (DC) + 6 Consulates (NY, SF, Chicago, Houston, Atlanta, Seattle)",
                    "student_welfare_hotline_available": True,
                    "stem_opt_eligibility": "36 Months (12 standard + 24 extension for CS)"
                }
            }
        
        elif country.upper() in ["UK", "UNITED KINGDOM"]:
            return {
                "country_pair": "India – United Kingdom",
                "overall_status": "Comprehensive Strategic Partnership",
                "last_diplomatic_briefing": "January 2025",
                "source": "High Commission of India, London & UK Home Office",
                "status_indicator": "LATEST CACHED DATA",
                "key_areas": [
                    {
                        "topic": "Graduate Route Post-Study Work Visa",
                        "summary": "International graduates with a recognized UK degree can apply for the 2-year Graduate Route post-study work visa (3 years for PhD holders) to work or search for work without employer sponsorship.",
                        "type": "Work Authorization",
                        "source": "UK Visas and Immigration (UKVI)",
                        "date_updated": "January 2025",
                        "nature": "Regulatory Benchmark"
                    }
                ],
                "bilateral_indicators": {
                    "diplomatic_relationship_tier": "Strategic Partnership",
                    "consular_presence_in_us": "High Commission (London) + Consulates",
                    "student_welfare_hotline_available": True,
                    "stem_opt_eligibility": "24 Months Graduate Route"
                }
            }

        return {
            "country_pair": f"India – {country}",
            "overall_status": "Standard Diplomatic Relations",
            "last_diplomatic_briefing": "Data unavailable",
            "source": "Ministry of External Affairs, Government of India",
            "status_indicator": "DATA UNAVAILABLE",
            "key_areas": [],
            "bilateral_indicators": {}
        }
