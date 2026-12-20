import os
from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import declarative_base, sessionmaker, relationship

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_FILE = os.path.join(BASE_DIR, "abrobuddy.db")
DATABASE_URL = f"sqlite:///{DB_FILE}"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    role = Column(String(50), default="user", nullable=False) # "user" or "admin"
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    # Student Profile Preferences
    academic_background = Column(String(255), nullable=True)
    academic_score = Column(String(100), nullable=True)
    primary_interest = Column(String(255), nullable=True)
    climate_preference = Column(String(100), nullable=True)
    transit_preference = Column(String(100), nullable=True)
    housing_preference = Column(String(100), nullable=True)

    # Relationships
    saved_reports = relationship("SavedReport", back_populates="user", cascade="all, delete-orphan")
    feedbacks = relationship("Feedback", back_populates="user")
    comments = relationship("FeedbackComment", back_populates="user")

    def to_dict(self):
        return {
            "id": self.id,
            "email": self.email,
            "full_name": self.full_name,
            "role": self.role,
            "is_active": self.is_active,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "profile": {
                "academic_background": self.academic_background,
                "academic_score": self.academic_score,
                "primary_interest": self.primary_interest,
                "climate_preference": self.climate_preference,
                "transit_preference": self.transit_preference,
                "housing_preference": self.housing_preference
            }
        }

class SavedReport(Base):
    __tablename__ = "saved_reports"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    country = Column(String(100), nullable=False)
    university_name = Column(String(255), nullable=False)
    program = Column(String(255), nullable=False)
    duration_years = Column(Float, default=2.0, nullable=False)
    annual_tuition = Column(Float, default=0.0, nullable=False)
    estimated_total_cost = Column(Float, default=0.0, nullable=False)
    affordability_status = Column(String(50), nullable=True)
    funding_difference = Column(Float, default=0.0, nullable=False)
    report_payload = Column(Text, nullable=True)  # JSON string of input parameters
    report_data = Column(Text, nullable=False)     # Complete JSON string of 8 sections
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User", back_populates="saved_reports")

    def to_dict(self, include_data: bool = False):
        import json
        res = {
            "id": self.id,
            "user_id": self.user_id,
            "title": self.title,
            "country": self.country,
            "university_name": self.university_name,
            "program": self.program,
            "duration_years": self.duration_years,
            "annual_tuition": self.annual_tuition,
            "estimated_total_cost": self.estimated_total_cost,
            "affordability_status": self.affordability_status,
            "funding_difference": self.funding_difference,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }
        if self.report_payload:
            try:
                res["report_payload"] = json.loads(self.report_payload)
            except Exception:
                res["report_payload"] = self.report_payload
        if include_data and self.report_data:
            try:
                res["report_data"] = json.loads(self.report_data)
            except Exception:
                res["report_data"] = self.report_data
        return res

class Feedback(Base):
    __tablename__ = "feedbacks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    user_name = Column(String(255), nullable=False)
    user_email = Column(String(255), nullable=False)
    rating = Column(Integer, nullable=False) # 1 to 5
    category = Column(String(100), default="General", nullable=False)
    message = Column(Text, nullable=False)
    status = Column(String(50), default="published", nullable=False) # "published", "archived"
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User", back_populates="feedbacks")
    comments = relationship("FeedbackComment", back_populates="feedback", cascade="all, delete-orphan")

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "user_name": self.user_name,
            "user_email": self.user_email,
            "rating": self.rating,
            "category": self.category,
            "message": self.message,
            "status": self.status,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "comments": [c.to_dict() for c in self.comments]
        }

class FeedbackComment(Base):
    __tablename__ = "feedback_comments"

    id = Column(Integer, primary_key=True, index=True)
    feedback_id = Column(Integer, ForeignKey("feedbacks.id"), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    user_name = Column(String(255), nullable=False)
    comment_text = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    feedback = relationship("Feedback", back_populates="comments")
    user = relationship("User", back_populates="comments")

    def to_dict(self):
        return {
            "id": self.id,
            "feedback_id": self.feedback_id,
            "user_id": self.user_id,
            "user_name": self.user_name,
            "comment_text": self.comment_text,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
