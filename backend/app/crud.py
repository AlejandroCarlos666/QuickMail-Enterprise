from sqlalchemy.orm import Session
from sqlalchemy import or_, desc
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


def create_message(db: Session, sender_id: int, receiver_id: int, content: str):
    db_message = models.Message(sender_id=sender_id, receiver_id=receiver_id, content=content)
    db.add(db_message)
    db.commit()
    db.refresh(db_message)
    return db_message


def get_messages_between_users(db: Session, user1_id: int, user2_id: int):
    return db.query(models.Message).filter(
        or_(
            (models.Message.sender_id == user1_id) & (models.Message.receiver_id == user2_id),
            (models.Message.sender_id == user2_id) & (models.Message.receiver_id == user1_id)
        )
    ).order_by(models.Message.created_at).all()


def get_conversations(db: Session, user_id: int):
    """Get all conversations for a user, grouped by the other user"""
    # Get all messages where user is sender or receiver
    messages = db.query(models.Message).filter(
        or_(
            models.Message.sender_id == user_id,
            models.Message.receiver_id == user_id
        )
    ).order_by(desc(models.Message.created_at)).all()
    
    # Group by the other user
    conversations = {}
    for msg in messages:
        other_user_id = msg.receiver_id if msg.sender_id == user_id else msg.sender_id
        if other_user_id not in conversations:
            other_user = db.query(models.User).filter(models.User.id == other_user_id).first()
            if other_user:
                conversations[other_user_id] = {
                    "username": other_user.username,
                    "user_id": other_user_id,
                    "last_message": msg.content,
                    "last_message_time": msg.created_at,
                    "unread_count": 0
                }
    
    return list(conversations.values())
