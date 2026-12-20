from typing import Dict, Any, List

class FinanceEngine:
    @staticmethod
    def calculate(
        annual_tuition: float,
        monthly_rent: float,
        duration_years: float,
        visa_fee: float = 160.0,
        annual_insurance: float = 1500.0,
        savings: float = 0.0,
        family_contribution: float = 0.0,
        other_funding: float = 0.0,
        custom_flight: float = 1200.0,
        custom_deposit: float = 1500.0,
        currency: str = "USD",
        currency_symbol: str = "$"
    ) -> Dict[str, Any]:
        """
        Calculates recurring vs one-time costs, total cost over duration,
        category breakdowns, and affordability metrics.
        Formula: Estimated Total Cost = (Annual Recurring Costs * Duration Years) + One-Time Costs
        """
        # Ensure positive valid duration
        years = max(0.5, float(duration_years))

        # --- 1. RECURRING ANNUAL EXPENSES ---
        # Accommodation: monthly rent * 12
        annual_accommodation = float(monthly_rent) * 12.0

        # Living expenses (annual estimates for international students)
        annual_food = 450.0 * 12.0            # $5,400 / year
        annual_utilities = 140.0 * 12.0       # $1,680 / year (electric, heating, wifi)
        annual_transport = 90.0 * 12.0        # $1,080 / year (public transit pass)
        annual_personal = 180.0 * 12.0        # $2,160 / year (clothing, phone, misc)
        annual_study_materials = 750.0        # $750 / year (textbooks, software licenses)
        
        annual_living = (
            annual_food +
            annual_utilities +
            annual_transport +
            annual_personal +
            annual_study_materials
        )

        # Health Insurance (recurring annual)
        insurance_per_year = float(annual_insurance) if annual_insurance > 0 else 1500.0

        # Annual Return/Incident travel
        annual_return_travel = 1000.0         # 1 annual trip or incidental regional travel

        # Total annual recurring
        annual_recurring_total = (
            float(annual_tuition) +
            annual_accommodation +
            annual_living +
            insurance_per_year +
            annual_return_travel
        )

        # Recurring cost for selected duration
        total_recurring_over_duration = annual_recurring_total * years

        # --- 2. ONE-TIME EXPENSES (NEVER MULTIPLIED BY YEARS) ---
        one_time_application_fee = 100.0
        one_time_visa_fee = float(visa_fee) if visa_fee > 0 else 160.0
        one_time_flight = float(custom_flight) if custom_flight > 0 else 1200.0
        one_time_deposit = float(custom_deposit) if custom_deposit > 0 else 1500.0
        one_time_emergency_buffer = 1000.0

        total_one_time = (
            one_time_application_fee +
            one_time_visa_fee +
            one_time_flight +
            one_time_deposit +
            one_time_emergency_buffer
        )

        # --- 3. ESTIMATED TOTAL COST ---
        estimated_total_cost = total_recurring_over_duration + total_one_time

        # Monthly estimate across selected duration
        total_months = years * 12.0
        monthly_estimate = estimated_total_cost / total_months if total_months > 0 else 0.0

        # --- 4. CATEGORY BREAKDOWN OVER SELECTED DURATION ---
        total_tuition = float(annual_tuition) * years
        total_accommodation = annual_accommodation * years
        total_living = annual_living * years
        total_travel = (annual_return_travel * years) + one_time_flight
        total_other = (
            (insurance_per_year * years) +
            one_time_application_fee +
            one_time_visa_fee +
            one_time_deposit +
            one_time_emergency_buffer
        )

        category_breakdown = [
            {
                "category": "Tuition & Academics",
                "annual": float(annual_tuition),
                "total": round(total_tuition, 2),
                "percentage": round((total_tuition / estimated_total_cost) * 100, 1) if estimated_total_cost > 0 else 0,
                "color": "#4f46e5"  # Indigo
            },
            {
                "category": "Accommodation (Housing)",
                "annual": round(annual_accommodation, 2),
                "total": round(total_accommodation, 2),
                "percentage": round((total_accommodation / estimated_total_cost) * 100, 1) if estimated_total_cost > 0 else 0,
                "color": "#0ea5e9"  # Sky
            },
            {
                "category": "Living Expenses & Food",
                "annual": round(annual_living, 2),
                "total": round(total_living, 2),
                "percentage": round((total_living / estimated_total_cost) * 100, 1) if estimated_total_cost > 0 else 0,
                "color": "#10b981"  # Emerald
            },
            {
                "category": "Travel & Flights",
                "annual": round(annual_return_travel, 2),
                "total": round(total_travel, 2),
                "percentage": round((total_travel / estimated_total_cost) * 100, 1) if estimated_total_cost > 0 else 0,
                "color": "#f59e0b"  # Amber
            },
            {
                "category": "Health, Visa & Admin",
                "annual": round(insurance_per_year, 2),
                "total": round(total_other, 2),
                "percentage": round((total_other / estimated_total_cost) * 100, 1) if estimated_total_cost > 0 else 0,
                "color": "#8b5cf6"  # Purple
            }
        ]

        # Year-by-Year Timeline
        timeline = []
        for y in range(1, int(years) + 1):
            # Year 1 includes one-time setup costs
            y_cost = annual_recurring_total + (total_one_time if y == 1 else 0)
            timeline.append({
                "year_label": f"Year {y}",
                "tuition": float(annual_tuition),
                "accommodation": round(annual_accommodation, 2),
                "living": round(annual_living, 2),
                "other": round(insurance_per_year + annual_return_travel + (total_one_time if y == 1 else 0), 2),
                "total": round(y_cost, 2)
            })
        
        # In case duration has fractional year (e.g. 1.5)
        if years != int(years):
            rem = years - int(years)
            timeline.append({
                "year_label": f"Final {int(rem * 12)} Mo",
                "tuition": round(float(annual_tuition) * rem, 2),
                "accommodation": round(annual_accommodation * rem, 2),
                "living": round(annual_living * rem, 2),
                "other": round((insurance_per_year + annual_return_travel) * rem, 2),
                "total": round(annual_recurring_total * rem, 2)
            })

        # --- 5. AFFORDABILITY CALCULATION ---
        total_available_funding = float(savings) + float(family_contribution) + float(other_funding)
        funding_difference = total_available_funding - estimated_total_cost

        is_surplus = funding_difference >= 0
        funding_coverage_pct = round((total_available_funding / estimated_total_cost) * 100, 1) if estimated_total_cost > 0 else 100.0

        return {
            "duration_years": years,
            "currency": currency,
            "currency_symbol": currency_symbol,
            "annual_recurring_cost": round(annual_recurring_total, 2),
            "one_time_costs": round(total_one_time, 2),
            "estimated_total_cost": round(estimated_total_cost, 2),
            "monthly_estimate": round(monthly_estimate, 2),
            "one_time_breakdown": {
                "application_fee": one_time_application_fee,
                "visa_fee": one_time_visa_fee,
                "initial_flight": one_time_flight,
                "setup_deposit": one_time_deposit,
                "emergency_buffer": one_time_emergency_buffer
            },
            "annual_breakdown": {
                "tuition": round(float(annual_tuition), 2),
                "accommodation": round(annual_accommodation, 2),
                "food": round(annual_food, 2),
                "utilities": round(annual_utilities, 2),
                "transport": round(annual_transport, 2),
                "personal": round(annual_personal, 2),
                "study_materials": round(annual_study_materials, 2),
                "insurance": round(insurance_per_year, 2),
                "annual_travel": round(annual_return_travel, 2)
            },
            "category_breakdown": category_breakdown,
            "timeline": timeline,
            "affordability": {
                "total_available_funding": round(total_available_funding, 2),
                "estimated_total_cost": round(estimated_total_cost, 2),
                "funding_difference": round(abs(funding_difference), 2),
                "status": "Remaining Buffer" if is_surplus else "Funding Gap",
                "is_surplus": is_surplus,
                "funding_coverage_percentage": min(funding_coverage_pct, 100.0),
                "student_profile_inputs": {
                    "savings": float(savings),
                    "family_contribution": float(family_contribution),
                    "other_funding": float(other_funding)
                }
            }
        }
