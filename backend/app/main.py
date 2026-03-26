from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from . import models, schemas, crud, auth
from .database import engine, get_db
import os

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Auth Service")

origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBearer()


@app.post("/register", response_model=schemas.UserOut)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    existing = crud.get_user_by_username(db, user.username)
    if existing:
        raise HTTPException(status_code=400, detail="Username already registered")
    salt = auth.gen_salt()
    password_hash = auth.hash_password(user.password, salt)
    db_user = crud.create_user(db, user.username, password_hash, salt)
    return db_user


@app.post("/login", response_model=schemas.Token)
def login(form: schemas.UserCreate, db: Session = Depends(get_db)):
    user = crud.get_user_by_username(db, form.username)
    if not user or not auth.verify_password(form.password, user.salt, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    access = auth.create_access_token(str(user.id))
    refresh = auth.create_refresh_token(str(user.id))
    return {"access_token": access, "refresh_token": refresh}


@app.post("/refresh", response_model=schemas.Token)
def refresh_token(payload: dict, db: Session = Depends(get_db)):
    rt = payload.get("refresh_token")
    if not rt:
        raise HTTPException(status_code=400, detail="Missing refresh_token")
    data = auth.decode_token(rt)
    if not data or "sub" not in data:
        raise HTTPException(status_code=401, detail="Invalid refresh token")
    user = crud.get_user(db, int(data["sub"]))
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    access = auth.create_access_token(str(user.id))
    refresh = auth.create_refresh_token(str(user.id))
    return {"access_token": access, "refresh_token": refresh}


@app.get("/me", response_model=schemas.UserOut)
def read_me(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    token = credentials.credentials
    data = auth.decode_token(token)
    if not data or "sub" not in data:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    user = crud.get_user(db, int(data["sub"]))
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user
