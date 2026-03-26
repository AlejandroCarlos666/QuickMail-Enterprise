from sqlalchemy.orm import Session
from . import models, schemas


def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()


def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()


def create_user(db: Session, username: str, password_hash: str, salt: str):
    db_user = models.User(username=username, password_hash=password_hash, salt=salt)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user
