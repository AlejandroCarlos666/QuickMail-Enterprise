import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.database import get_db
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.database import Base

SQLALCHEMY_DATABASE_URL = "sqlite:///./test_integration.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base.metadata.create_all(bind=engine)

def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

def test_register():
    response = client.post("/register", json={"username": "testuser", "password": "testpass"})
    assert response.status_code == 200
    data = response.json()
    assert data["username"] == "testuser"

def test_login():
    # Primero registrar
    client.post("/register", json={"username": "testuser2", "password": "testpass"})
    # Luego login
    response = client.post("/login", json={"username": "testuser2", "password": "testpass"})
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert "refresh_token" in data

def test_login_invalid():
    response = client.post("/login", json={"username": "nonexistent", "password": "wrong"})
    assert response.status_code == 401

def test_me_protected():
    # Registrar y login
    client.post("/register", json={"username": "testuser3", "password": "testpass"})
    login_resp = client.post("/login", json={"username": "testuser3", "password": "testpass"})
    token = login_resp.json()["access_token"]
    # Acceder a /me
    response = client.get("/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 200
    data = response.json()
    assert data["username"] == "testuser3"