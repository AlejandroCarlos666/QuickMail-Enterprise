from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from .. import models, schemas, crud, auth
from ..database import get_db

router = APIRouter(prefix="", tags=["auth"])
security = HTTPBearer()


def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    """Dependency to get the current authenticated user"""
    token = credentials.credentials
    data = auth.decode_token(token)
    if not data or "sub" not in data:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    user = crud.get_user(db, int(data["sub"]))
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@router.post("/register", response_model=schemas.UserOut)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    """Register a new user"""
    existing = crud.get_user_by_username(db, user.username)
    if existing:
        raise HTTPException(status_code=400, detail="Username already registered")
    salt = auth.gen_salt()
    password_hash = auth.hash_password(user.password, salt)
    db_user = crud.create_user(db, user.username, password_hash, salt)
    return db_user


@router.post("/login", response_model=schemas.Token)
def login(form: schemas.UserCreate, db: Session = Depends(get_db)):
    """Login and get access tokens"""
    user = crud.get_user_by_username(db, form.username)
    if not user or not auth.verify_password(form.password, user.salt, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    access = auth.create_access_token(str(user.id))
    refresh = auth.create_refresh_token(str(user.id))
    return {"access_token": access, "refresh_token": refresh}


@router.post("/refresh", response_model=schemas.Token)
def refresh_token(payload: dict, db: Session = Depends(get_db)):
    """Refresh access token using refresh token"""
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


@router.get("/me", response_model=schemas.UserOut)
def read_me(current_user: models.User = Depends(get_current_user)):
    """Get current user information"""
    return current_user
