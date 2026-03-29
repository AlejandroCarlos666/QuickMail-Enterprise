from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, crud
from ..database import get_db
from .auth import get_current_user

router = APIRouter(prefix="/messages", tags=["messages"])


@router.post("", response_model=schemas.MessageOut)
def send_message(
    message: schemas.MessageCreate,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Send a message to another user"""
    receiver = crud.get_user_by_username(db, message.receiver_username)
    if not receiver:
        raise HTTPException(status_code=404, detail="Receiver not found")
    if receiver.id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot send message to yourself")
    
    db_message = crud.create_message(db, current_user.id, receiver.id, message.content)
    
    return schemas.MessageOut(
        id=db_message.id,
        sender_id=db_message.sender_id,
        sender_username=current_user.username,
        receiver_id=db_message.receiver_id,
        receiver_username=receiver.username,
        content=db_message.content,
        created_at=db_message.created_at
    )


@router.get("/conversations", response_model=List[schemas.ConversationOut])
def get_conversations(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all conversations for the current user"""
    return crud.get_conversations(db, current_user.id)


@router.get("/{username}", response_model=List[schemas.MessageOut])
def get_messages(
    username: str,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all messages between current user and specified user"""
    other_user = crud.get_user_by_username(db, username)
    if not other_user:
        raise HTTPException(status_code=404, detail="User not found")
    
    messages = crud.get_messages_between_users(db, current_user.id, other_user.id)
    
    return [
        schemas.MessageOut(
            id=msg.id,
            sender_id=msg.sender_id,
            sender_username=msg.sender.username if msg.sender else None,
            receiver_id=msg.receiver_id,
            receiver_username=msg.receiver.username if msg.receiver else None,
            content=msg.content,
            created_at=msg.created_at
        )
        for msg in messages
    ]
