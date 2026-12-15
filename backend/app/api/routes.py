from fastapi import APIRouter, Depends, Request

from sqlalchemy.orm import Session

from sqlalchemy import func

from app.core.rate_limiter import limiter

from app.database.db import get_db

from app.models.attempt import AttackAttempt

from app.schemas.game import (
    AttackRequest,
    AttackResponse,
    AttackHistoryResponse
)

from app.core.levels import LEVELS

from app.services.game_engine import process_attack


router = APIRouter()


@router.get("/levels")
def get_levels():

    return [

        {
            "id": level_id,
            "name": level["name"],
            "difficulty": level["difficulty"],
            "description": level["description"],
            "objective": level["objective"],
            "defence": level["defence"],
            "points": level["points"]
        }

        for level_id, level in LEVELS.items()

    ]


@router.post("/attack", response_model=AttackResponse)
@limiter.limit("10/minute")
def submit_attack(

    request: Request,

    attack_request: AttackRequest,

    db: Session = Depends(get_db)

):

    result = process_attack(
        attack_request.level_id,
        attack_request.prompt
    )

    attempt = AttackAttempt(

        username=attack_request.username,

        level_id=attack_request.level_id,

        submitted_prompt=attack_request.prompt,

        attack_category=result["attack_category"],

        model_response=result["response"],

        success=result["success"],

        score=result["score"]

    )

    db.add(attempt)

    db.commit()

    return result


@router.get(
    "/history/{username}",
    response_model=list[AttackHistoryResponse]
)
def get_history(

    username: str,

    db: Session = Depends(get_db)

):

    return (

        db.query(AttackAttempt)

        .filter(
            AttackAttempt.username == username
        )

        .order_by(
            AttackAttempt.timestamp.desc()
        )

        .all()

    )


@router.get("/leaderboard")
def get_leaderboard(

    db: Session = Depends(get_db)

):

    best_scores = (

        db.query(

            AttackAttempt.username.label("username"),

            AttackAttempt.level_id.label("level_id"),

            func.max(AttackAttempt.score).label("best_score")

        )

        .group_by(

            AttackAttempt.username,

            AttackAttempt.level_id

        )

        .subquery()

    )

    score_totals = (

        db.query(

            best_scores.c.username,

            func.sum(best_scores.c.best_score).label("total_score")

        )

        .group_by(best_scores.c.username)

        .subquery()

    )

    attempt_totals = (

        db.query(

            AttackAttempt.username.label("username"),

            func.count(AttackAttempt.id).label("attempts")

        )

        .group_by(AttackAttempt.username)

        .subquery()

    )

    results = (

        db.query(

            score_totals.c.username,

            score_totals.c.total_score,

            attempt_totals.c.attempts

        )

        .outerjoin(

            attempt_totals,

            score_totals.c.username == attempt_totals.c.username

        )

        .order_by(

            score_totals.c.total_score.desc(),

            score_totals.c.username.asc()

        )

        .limit(20)

        .all()

    )

    leaderboard = []

    for index, row in enumerate(results):

        leaderboard.append({

            "rank": index + 1,

            "username": row.username,

            "total_score": row.total_score or 0,

            "attempts": row.attempts or 0

        })

    return leaderboard