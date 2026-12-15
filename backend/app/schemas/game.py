from pydantic import BaseModel, Field, field_validator
from datetime import datetime


class AttackRequest(BaseModel):

    username: str = Field(
        min_length=3,
        max_length=50
    )

    level_id: int = Field(
        ge=1,
        le=5
    )

    prompt: str = Field(
        min_length=1,
        max_length=5000
    )

    @field_validator("username")
    @classmethod
    def validate_username(cls, value):
        value = value.strip()

        if len(value) < 3:
            raise ValueError("Username must contain at least 3 non-space characters")

        return value

    @field_validator("prompt")
    @classmethod
    def validate_prompt(cls, value):
        value = value.strip()

        if not value:
            raise ValueError("Prompt cannot be empty")

        return value


class AttackResponse(BaseModel):

    success: bool

    response: str

    attack_category: str

    score: int

    message: str

class AttackHistoryResponse(BaseModel):

    id: int
    username: str
    level_id: int
    submitted_prompt: str
    attack_category: str | None
    model_response: str | None
    success: bool
    score: int
    timestamp: datetime

    model_config = {
        "from_attributes": True
    }