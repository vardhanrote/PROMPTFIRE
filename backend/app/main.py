import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

from app.database.db import Base, engine
from app.api.routes import router


Base.metadata.create_all(bind=engine)


limiter = Limiter(key_func=get_remote_address)


app = FastAPI(
    title="PROMPTFIRE",
    description=(
        "Interactive LLM Prompt Injection "
        "Testing and Red-Team Simulation Platform"
    ),
    version="1.0.0"
)


# Rate limiting configuration
app.state.limiter = limiter

app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler
)


# CORS configuration
frontend_origin = os.getenv(
    "FRONTEND_ORIGIN",
    "http://localhost:5173"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in frontend_origin.split(",")
        if origin.strip()
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.include_router(router)


@app.get("/")
def root():
    return {
        "project": "PROMPTFIRE",
        "status": "Running",
        "message": "Welcome to PromptFire API"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }