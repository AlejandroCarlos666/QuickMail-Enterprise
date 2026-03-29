from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from . import models
from .database import engine
from .routers import auth, messages
import os

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="QuickMail API", version="1.0.0")

origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(messages.router)


@app.get("/")
def root():
    return {"message": "QuickMail API - A mini Gmail clone", "version": "1.0.0"}
