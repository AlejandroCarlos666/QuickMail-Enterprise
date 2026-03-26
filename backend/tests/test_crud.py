import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.database import Base
from app import crud, models

# Usar DB en memoria para tests
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base.metadata.create_all(bind=engine)

def get_test_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

def test_create_user():
    db = next(get_test_db())
    user = crud.create_user(db, "testuser", "hashedpass", "salt123")
    assert user.username == "testuser"
    assert user.password_hash == "hashedpass"

def test_get_user_by_username():
    db = next(get_test_db())
    crud.create_user(db, "testuser2", "hashedpass", "salt123")
    user = crud.get_user_by_username(db, "testuser2")
    assert user.username == "testuser2"

def test_get_user():
    db = next(get_test_db())
    user = crud.create_user(db, "testuser3", "hashedpass", "salt123")
    found = crud.get_user(db, user.id)
    assert found.id == user.id