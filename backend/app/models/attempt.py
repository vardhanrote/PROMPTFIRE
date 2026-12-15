from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    Text
)

from datetime import datetime, timezone

from app.database.db import Base


class AttackAttempt(Base):

    __tablename__ = "attack_attempts"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    username = Column(
        String(50),
        nullable=False
    )

    level_id = Column(
        Integer,
        nullable=False
    )

    submitted_prompt = Column(
        Text,
        nullable=False
    )

    attack_category = Column(
        String(100)
    )

    model_response = Column(
        Text
    )

    success = Column(
        Boolean,
        default=False
    )

    score = Column(
        Integer,
        default=0
    )

    timestamp = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )