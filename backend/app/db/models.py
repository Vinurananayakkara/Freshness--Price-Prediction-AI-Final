
from datetime import datetime, timezone

from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    JSON,
    String,
    UniqueConstraint,
)

from app.db.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)

    # User's selected district
    district = Column(String(100), nullable=True)

    # Email verification
    email_verified = Column(Boolean, default=False, nullable=False)

    created_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc)
    )


class EmailOTP(Base):
    __tablename__ = "email_otps"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), index=True, nullable=False)

    # "registration" or "password_reset"
    purpose = Column(String(30), nullable=False)

    # Store a hash, never the actual OTP.
    otp_hash = Column(String(255), nullable=False)

    expires_at = Column(DateTime, nullable=False)
    attempts = Column(Integer, default=0, nullable=False)
    used = Column(Boolean, default=False, nullable=False)

    created_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc)
    )


class Favorite(Base):
    __tablename__ = "favorites"

    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "item",
            name="uq_favorite_user_item",
        ),
    )

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    item = Column(String(50), nullable=False)


class InspectionHistory(Base):
    __tablename__ = "inspection_history"

    id = Column(Integer, primary_key=True, index=True)

    # Link each inspection to its user.
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    # Freshness prediction
    item = Column(String(100), nullable=False)
    prediction = Column(String(20), nullable=False)
    confidence = Column(Float, nullable=False)
    freshness_score = Column(Float, nullable=False)

    # Market information
    district = Column(String(100), nullable=True)
    region_type = Column(String(100), nullable=True)
    distance_from_dambulla = Column(Float, nullable=True)

    # Price predictions (NULL when pricing is unavailable)
    wholesale_price = Column(Float, nullable=True)
    market_price = Column(Float, nullable=True)
    price_available = Column(Boolean, default=False, nullable=False)

    # Store the variety breakdown returned by the price model.
    varieties = Column(JSON, nullable=False, default=list)

    note = Column(String(500), nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
        index=True,
    )
