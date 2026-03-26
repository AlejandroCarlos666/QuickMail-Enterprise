import pytest
from app.auth import gen_salt, hash_password, verify_password, create_access_token, decode_token

def test_gen_salt():
    salt1 = gen_salt()
    salt2 = gen_salt()
    assert len(salt1) == 32
    assert salt1 != salt2

def test_hash_password():
    password = "testpass"
    salt = gen_salt()
    hashed = hash_password(password, salt)
    assert hashed != password
    assert verify_password(password, salt, hashed)

def test_verify_password():
    password = "testpass"
    salt = gen_salt()
    hashed = hash_password(password, salt)
    assert verify_password(password, salt, hashed)
    assert not verify_password("wrongpass", salt, hashed)

def test_create_access_token():
    token = create_access_token("1")
    assert token
    data = decode_token(token)
    assert data["sub"] == "1"

def test_decode_token():
    token = create_access_token("1")
    data = decode_token(token)
    assert data["sub"] == "1"
    assert not decode_token("invalid")