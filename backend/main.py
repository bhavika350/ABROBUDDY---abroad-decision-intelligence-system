import os
import json
import re
from fastapi import FastAPI, Query, HTTPException, Depends, status, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List
from sqlalchemy.orm import Session

from backend.data_loader import DataLoader
from backend.finance_engine import FinanceEngine
from backend.compatibility_engine import CompatibilityEngine
from backend.risk_engine import RiskEngine
from backend.services.relations_service import RelationsService
from backend.services.alerts_service import AlertsService

from backend.database import init_db, get_db, User, SavedReport, Feedback, FeedbackComment
from backend.auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    get_optional_user,
    require_admin
)

app = FastAPI(
    title="AbroBuddy Decision Intelligence API",
    description="Backend services for personalized study-abroad decision intelligence platform.",
    version="1.0.0"
)

# Enable CORS for local Vite dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup event to warm data loader and initialize database
@app.on_event("startup")
def startup_event():
    DataLoader.get_instance()
    init_db()

# Models
class FinanceCalculateRequest(BaseModel):
    annual_tuition: float
    monthly_rent: float
    duration_years: float = 2.0
    visa_fee: float = 160.0
    annual_insurance: float = 1500.0
    savings: float = 0.0
    family_contribution: float = 0.0
    other_funding: float = 0.0
    custom_flight: float = 1200.0
    custom_deposit: float = 1500.0
    currency: str = "USD"
    currency_symbol: str = "$"

class ReportGenerateRequest(BaseModel):
    # Destination choices
    country: str = "USA"
    category: str = "computer_science"
    university_id: str
    university_name: str
    city: str
    program: str = "Computer Science"
    level: str = "Master"
    
    # Selected duration
    duration_years: float = 2.0
    
    # Financial inputs from student
    annual_tuition: float
    monthly_rent: float
    savings: float = 0.0
    family_contribution: float = 0.0
    other_funding: float = 0.0
    custom_flight: float = 1200.0
    custom_deposit: float = 1500.0
    visa_fee: float = 160.0
    annual_insurance: float = 1500.0
    
    # Student profile inputs
    academic_background: Optional[str] = "Bachelor of Technology in Computer Science"
    academic_score: Optional[str] = "8.5 CGPA / 3.6 GPA"
    climate_preference: Optional[str] = "Temperate / Moderate"
    transit_preference: Optional[str] = "Public Transit Friendly"
    living_cost_index: Optional[float] = None

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "AbroBuddy API"}

@app.get("/api/countries")
def get_countries():
    dl = DataLoader.get_instance()
    return {"countries": dl.get_countries()}

@app.get("/api/categories")
def get_categories(country: str = "USA"):
    dl = DataLoader.get_instance()
    return {"categories": dl.get_categories(country)}

@app.get("/api/universities")
def get_universities(
    country: str = Query("USA"),
    category: str = Query("computer_science")
):
    dl = DataLoader.get_instance()
    unis = dl.get_universities(country, category)
    return {
        "country": country,
        "category": category,
        "count": len(unis),
        "universities": unis
    }

@app.post("/api/finance/calculate")
def calculate_finance(req: FinanceCalculateRequest):
    return FinanceEngine.calculate(
        annual_tuition=req.annual_tuition,
        monthly_rent=req.monthly_rent,
        duration_years=req.duration_years,
        visa_fee=req.visa_fee,
        annual_insurance=req.annual_insurance,
        savings=req.savings,
        family_contribution=req.family_contribution,
        other_funding=req.other_funding,
        custom_flight=req.custom_flight,
        custom_deposit=req.custom_deposit,
        currency=req.currency,
        currency_symbol=req.currency_symbol
    )

@app.get("/api/city/indicators")
def get_city_indicators(city: str = Query("Boston"), country: str = Query("USA")):
    dl = DataLoader.get_instance()
    return dl.get_city_indicators(city, country)

@app.get("/api/country/risk")
def get_country_risk(city: str = Query("Boston"), country: str = Query("USA")):
    return RiskEngine.assess_country_risk(city, country)

@app.get("/api/country/relations")
def get_country_relations(country: str = Query("USA")):
    return RelationsService.get_india_relations(country)

@app.get("/api/alerts")
def get_dynamic_alerts(city: str = Query("Boston"), country: str = Query("USA")):
    return AlertsService.get_dynamic_alerts(city, country)

@app.post("/api/report/generate")
def generate_report(req: ReportGenerateRequest):
    """
    Assembles the complete 8-section interactive study-abroad dossier:
    1. University Overview
    2. Financial Report
    3. Can I Afford It?
    4. Your Financial Profile
    5. Life Compatibility
    6. Dynamic Country Risk
    7. India-Country Relations
    8. Dynamic Alerts
    """
    dl = DataLoader.get_instance()
    
    # Lookup university detail
    unis = dl.get_universities(req.country, req.category)
    selected_uni = None
    for u in unis:
        if u["id"] == req.university_id or u["name"].lower() == req.university_name.lower():
            selected_uni = u
            break
    
    if not selected_uni:
        # Fallback to provided info
        selected_uni = {
            "id": req.university_id,
            "name": req.university_name,
            "city": req.city,
            "country": req.country,
            "program": req.program,
            "level": req.level,
            "annual_tuition_usd": req.annual_tuition,
            "monthly_rent_usd": req.monthly_rent,
            "living_cost_index": req.living_cost_index,
            "qs_rank_2025": "-",
            "qs_overall_score": "-"
        }

    # 1. University Overview
    university_overview = {
        "name": selected_uni.get("name"),
        "country": req.country,
        "city": selected_uni.get("city"),
        "program": req.program or selected_uni.get("program"),
        "level": req.level or selected_uni.get("level"),
        "duration_years": req.duration_years,
        "qs_rank_2025": selected_uni.get("qs_rank_2025"),
        "qs_overall_score": selected_uni.get("qs_overall_score"),
        "academic_reputation": selected_uni.get("academic_reputation"),
        "employer_reputation": selected_uni.get("employer_reputation"),
        "tuition_per_year": req.annual_tuition,
        "monthly_rent": req.monthly_rent,
        "source": "QS World University Rankings 2025 & International Education Costs Dataset"
    }

    # 2 & 3 & 4. Financial Calculations & Affordability
    financial_data = FinanceEngine.calculate(
        annual_tuition=req.annual_tuition,
        monthly_rent=req.monthly_rent,
        duration_years=req.duration_years,
        visa_fee=req.visa_fee,
        annual_insurance=req.annual_insurance,
        savings=req.savings,
        family_contribution=req.family_contribution,
        other_funding=req.other_funding,
        custom_flight=req.custom_flight,
        custom_deposit=req.custom_deposit
    )

    # 5. Life Compatibility
    compatibility = CompatibilityEngine.assess_compatibility(
        city=selected_uni.get("city", req.city),
        country=req.country,
        climate_preference=req.climate_preference,
        transit_preference=req.transit_preference,
        living_cost_index=req.living_cost_index or selected_uni.get("living_cost_index")
    )

    # 6. Dynamic Country Risk
    risk_data = RiskEngine.assess_country_risk(
        city=selected_uni.get("city", req.city),
        country=req.country
    )

    # 7. India–Country Relations
    relations_data = RelationsService.get_india_relations(req.country)

    # 8. Dynamic Alerts
    alerts_data = AlertsService.get_dynamic_alerts(
        city=selected_uni.get("city", req.city),
        country=req.country
    )

    # Compile the 8 sections
    report = {
        "meta": {
            "title": f"AbroBuddy Dossier: {selected_uni.get('name')} ({req.program})",
            "country": req.country,
            "duration_years": req.duration_years,
            "generated_at": "Presentation Edition 2025",
            "destination_city": selected_uni.get("city", req.city)
        },
        "section_1_university_overview": university_overview,
        "section_2_financial_report": financial_data,
        "section_3_affordability": financial_data["affordability"],
        "section_4_financial_profile": {
            "savings": req.savings,
            "family_contribution": req.family_contribution,
            "other_funding": req.other_funding,
            "total_available_funding": financial_data["affordability"]["total_available_funding"],
            "academic_background": req.academic_background,
            "academic_score": req.academic_score
        },
        "section_5_life_compatibility": compatibility,
        "section_6_dynamic_country_risk": risk_data,
        "section_7_india_relations": relations_data,
        "section_8_dynamic_alerts": alerts_data
    }

    return report


# =============================================================================
# REQUEST MODELS FOR AUTH, PROFILE, HISTORY, FEEDBACK & ADMIN
# =============================================================================

class UserRegisterRequest(BaseModel):
    email: str
    password: str
    full_name: str

class UserLoginRequest(BaseModel):
    email: str
    password: str

class UserProfileUpdateRequest(BaseModel):
    full_name: Optional[str] = None
    academic_background: Optional[str] = None
    academic_score: Optional[str] = None
    primary_interest: Optional[str] = None
    climate_preference: Optional[str] = None
    transit_preference: Optional[str] = None
    housing_preference: Optional[str] = None

class SaveReportRequest(BaseModel):
    title: str
    country: str
    university_name: str
    program: str
    duration_years: float = 2.0
    annual_tuition: float = 0.0
    estimated_total_cost: float = 0.0
    affordability_status: Optional[str] = None
    funding_difference: float = 0.0
    report_payload: Optional[Dict[str, Any]] = None
    report_data: Dict[str, Any]

class FeedbackCreateRequest(BaseModel):
    rating: int = Field(..., ge=1, le=5)
    category: str = "General"
    message: str

class FeedbackCommentRequest(BaseModel):
    comment_text: str

class AdminUserStatusRequest(BaseModel):
    is_active: Optional[bool] = None
    role: Optional[str] = None

class AdminFeedbackStatusRequest(BaseModel):
    status: str


# =============================================================================
# AUTHENTICATION ENDPOINTS (SIGN-UP, SIGN-IN, LOGOUT)
# =============================================================================

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

@app.post("/api/auth/register")
def register_user(req: UserRegisterRequest, db: Session = Depends(get_db)):
    email = req.email.strip().lower()
    full_name = req.full_name.strip()
    password = req.password

    if not EMAIL_REGEX.match(email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid email format. Please provide a valid email address."
        )

    if len(password) < 6:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password must be at least 6 characters long."
        )

    if not full_name:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Full name is required."
        )

    # Check if email is already taken
    existing = db.query(User).filter(User.email == email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists."
        )

    # Grant admin if first registered user or specifically designated
    user_count = db.query(User).count()
    assigned_role = "admin" if (user_count == 0 or email.startswith("admin@")) else "user"

    hashed_pw = hash_password(password)
    user = User(
        email=email,
        hashed_password=hashed_pw,
        full_name=full_name,
        role=assigned_role,
        is_active=True
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token({"sub": str(user.id), "email": user.email, "role": user.role})
    return {
        "status": "success",
        "message": "User registered successfully",
        "token": token,
        "user": user.to_dict()
    }

@app.post("/api/auth/login")
def login_user(req: UserLoginRequest, db: Session = Depends(get_db)):
    email = req.email.strip().lower()
    user = db.query(User).filter(User.email == email).first()

    if not user or not verify_password(req.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password."
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account has been deactivated. Please contact support."
        )

    token = create_access_token({"sub": str(user.id), "email": user.email, "role": user.role})
    return {
        "status": "success",
        "message": "Signed in successfully",
        "token": token,
        "user": user.to_dict()
    }

@app.get("/api/auth/me")
def get_me(current_user: User = Depends(get_current_user)):
    return {
        "status": "success",
        "user": current_user.to_dict()
    }

@app.post("/api/auth/logout")
def logout_user():
    return {
        "status": "success",
        "message": "Signed out successfully"
    }


# =============================================================================
# USER PROFILE & PERSISTENT HISTORY ENDPOINTS
# =============================================================================

@app.put("/api/user/profile")
def update_profile(
    req: UserProfileUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if req.full_name is not None and req.full_name.strip():
        current_user.full_name = req.full_name.strip()
    if req.academic_background is not None:
        current_user.academic_background = req.academic_background.strip()
    if req.academic_score is not None:
        current_user.academic_score = req.academic_score.strip()
    if req.primary_interest is not None:
        current_user.primary_interest = req.primary_interest.strip()
    if req.climate_preference is not None:
        current_user.climate_preference = req.climate_preference.strip()
    if req.transit_preference is not None:
        current_user.transit_preference = req.transit_preference.strip()
    if req.housing_preference is not None:
        current_user.housing_preference = req.housing_preference.strip()

    db.commit()
    db.refresh(current_user)
    return {
        "status": "success",
        "message": "Profile updated successfully",
        "user": current_user.to_dict()
    }

@app.post("/api/user/history")
def save_dossier_to_history(
    req: SaveReportRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    payload_str = json.dumps(req.report_payload) if req.report_payload else None
    data_str = json.dumps(req.report_data)

    saved_report = SavedReport(
        user_id=current_user.id,
        title=req.title.strip() or f"{req.university_name} - {req.program}",
        country=req.country,
        university_name=req.university_name,
        program=req.program,
        duration_years=req.duration_years,
        annual_tuition=req.annual_tuition,
        estimated_total_cost=req.estimated_total_cost,
        affordability_status=req.affordability_status,
        funding_difference=req.funding_difference,
        report_payload=payload_str,
        report_data=data_str
    )
    db.add(saved_report)
    db.commit()
    db.refresh(saved_report)

    return {
        "status": "success",
        "message": "Dossier report saved to your persistent history",
        "report": saved_report.to_dict(include_data=True)
    }

@app.get("/api/user/history")
def list_user_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Only return history belonging to the current user
    reports = db.query(SavedReport).filter(SavedReport.user_id == current_user.id).order_by(SavedReport.id.desc()).all()
    return {
        "status": "success",
        "count": len(reports),
        "reports": [r.to_dict(include_data=False) for r in reports]
    }

@app.get("/api/user/history/{history_id}")
def get_user_history_detail(
    history_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Enforce ownership: report must belong to current user
    report = db.query(SavedReport).filter(
        SavedReport.id == history_id,
        SavedReport.user_id == current_user.id
    ).first()

    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Saved report not found in your account."
        )

    return {
        "status": "success",
        "report": report.to_dict(include_data=True)
    }

@app.delete("/api/user/history/{history_id}")
def delete_user_history(
    history_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    report = db.query(SavedReport).filter(
        SavedReport.id == history_id,
        SavedReport.user_id == current_user.id
    ).first()

    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Saved report not found."
        )

    db.delete(report)
    db.commit()
    return {
        "status": "success",
        "message": "Saved report successfully deleted."
    }


# =============================================================================
# FEEDBACK & COMMENTS ENDPOINTS
# =============================================================================

@app.get("/api/feedback")
def get_published_feedback(db: Session = Depends(get_db)):
    """Public endpoint: visitors and users can read real published feedback."""
    feedbacks = db.query(Feedback).filter(Feedback.status == "published").order_by(Feedback.id.desc()).all()
    return {
        "status": "success",
        "count": len(feedbacks),
        "feedback": [f.to_dict() for f in feedbacks]
    }

@app.post("/api/feedback")
def submit_feedback(
    req: FeedbackCreateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    msg = req.message.strip()
    if len(msg) < 3:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Feedback message must be at least 3 characters."
        )

    feedback = Feedback(
        user_id=current_user.id,
        user_name=current_user.full_name,
        user_email=current_user.email,
        rating=req.rating,
        category=req.category.strip() or "General",
        message=msg,
        status="published"
    )
    db.add(feedback)
    db.commit()
    db.refresh(feedback)

    return {
        "status": "success",
        "message": "Thank you for your feedback!",
        "feedback": feedback.to_dict()
    }

@app.post("/api/feedback/{feedback_id}/comments")
def add_feedback_comment(
    feedback_id: int,
    req: FeedbackCommentRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    feedback = db.query(Feedback).filter(Feedback.id == feedback_id).first()
    if not feedback:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Feedback entry not found."
        )

    text = req.comment_text.strip()
    if not text:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Comment text cannot be empty."
        )

    comment = FeedbackComment(
        feedback_id=feedback.id,
        user_id=current_user.id,
        user_name=current_user.full_name,
        comment_text=text
    )
    db.add(comment)
    db.commit()
    db.refresh(comment)

    return {
        "status": "success",
        "message": "Comment posted successfully",
        "comment": comment.to_dict()
    }


# =============================================================================
# ADMIN DASHBOARD ENDPOINTS (PROTECTED VIA require_admin)
# =============================================================================

@app.get("/api/admin/stats")
def get_admin_stats(
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    total_users = db.query(User).count()
    active_users = db.query(User).filter(User.is_active == True).count()
    total_reports = db.query(SavedReport).count()
    total_feedbacks = db.query(Feedback).count()
    published_feedbacks = db.query(Feedback).filter(Feedback.status == "published").count()

    all_feedbacks = db.query(Feedback).all()
    avg_rating = round(sum(f.rating for f in all_feedbacks) / len(all_feedbacks), 1) if all_feedbacks else 0.0

    category_counts = {}
    for f in all_feedbacks:
        cat = f.category or "General"
        category_counts[cat] = category_counts.get(cat, 0) + 1

    return {
        "status": "success",
        "stats": {
            "total_users": total_users,
            "active_users": active_users,
            "inactive_users": total_users - active_users,
            "total_saved_reports": total_reports,
            "total_feedbacks": total_feedbacks,
            "published_feedbacks": published_feedbacks,
            "average_rating": avg_rating,
            "category_distribution": category_counts
        }
    }

@app.get("/api/admin/users")
def get_admin_users(
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    users = db.query(User).order_by(User.id.desc()).all()
    # Safely project user info without exposing passwords
    user_list = []
    for u in users:
        user_list.append({
            "id": u.id,
            "email": u.email,
            "full_name": u.full_name,
            "role": u.role,
            "is_active": u.is_active,
            "created_at": u.created_at.isoformat() if u.created_at else None,
            "saved_reports_count": len(u.saved_reports)
        })

    return {
        "status": "success",
        "count": len(user_list),
        "users": user_list
    }

@app.put("/api/admin/users/{user_id}/status")
def update_user_status(
    user_id: int,
    req: AdminUserStatusRequest,
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    target_user = db.query(User).filter(User.id == user_id).first()
    if not target_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found."
        )

    if target_user.id == admin.id and req.is_active is False:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You cannot deactivate your own administrative account."
        )

    if req.is_active is not None:
        target_user.is_active = req.is_active
    if req.role is not None and req.role in ["user", "admin"]:
        if target_user.id == admin.id and req.role != "admin":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="You cannot revoke your own administrator role."
            )
        target_user.role = req.role

    db.commit()
    db.refresh(target_user)

    return {
        "status": "success",
        "message": f"User {target_user.email} updated successfully.",
        "user": target_user.to_dict()
    }

@app.get("/api/admin/feedback")
def get_admin_feedback(
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    feedbacks = db.query(Feedback).order_by(Feedback.id.desc()).all()
    return {
        "status": "success",
        "count": len(feedbacks),
        "feedback": [f.to_dict() for f in feedbacks]
    }

@app.put("/api/admin/feedback/{feedback_id}/status")
def update_feedback_status(
    feedback_id: int,
    req: AdminFeedbackStatusRequest,
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    feedback = db.query(Feedback).filter(Feedback.id == feedback_id).first()
    if not feedback:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Feedback not found."
        )

    if req.status not in ["published", "archived"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Status must be either 'published' or 'archived'."
        )

    feedback.status = req.status
    db.commit()
    db.refresh(feedback)

    return {
        "status": "success",
        "message": f"Feedback status changed to {feedback.status}.",
        "feedback": feedback.to_dict()
    }

