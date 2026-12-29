from fastapi import APIRouter, Depends, Query
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.api.auth import get_current_user
from app.db.database import get_db
from app.db.models import InspectionHistory, User

router = APIRouter()


@router.get("")
def get_history(
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    query = (
        db.query(InspectionHistory)
        .filter(InspectionHistory.user_id == current_user.id)
        .order_by(InspectionHistory.created_at.desc(), InspectionHistory.id.desc())
    )
    total = query.count()
    records = query.offset(offset).limit(limit).all()
    return {
        "total": total,
        "limit": limit,
        "offset": offset,
        "items": [
            {
                "id": row.id,
                "item": row.item,
                "prediction": row.prediction,
                "confidence": row.confidence,
                "freshness_score": row.freshness_score,
                "district": row.district,
                "region_type": row.region_type,
                "distance_from_dambulla": row.distance_from_dambulla,
                "wholesale_price": row.wholesale_price,
                "market_price": row.market_price,
                "price_available": row.price_available,
                "varieties": row.varieties or [],
                "note": row.note,
                "created_at": row.created_at.isoformat() if row.created_at else None,
            }
            for row in records
        ],
    }


@router.get("/stats")
def get_history_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    base = db.query(InspectionHistory).filter(
        InspectionHistory.user_id == current_user.id
    )
    total = base.count()
    fresh = base.filter(InspectionHistory.prediction == "Fresh").count()
    rotten = base.filter(InspectionHistory.prediction == "Rotten").count()
    average = db.query(func.avg(InspectionHistory.freshness_score)).filter(
        InspectionHistory.user_id == current_user.id
    ).scalar()
    return {
        "total_inspections": total,
        "fresh_count": fresh,
        "rotten_count": rotten,
        "average_freshness_score": round(float(average), 1) if average is not None else None,
    }
