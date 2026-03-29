from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class UserCreate(BaseModel):
    username: str
    password: str


class UserOut(BaseModel):
    id: int
    username: str
    created_at: Optional[datetime]

    model_config = {
        "from_attributes": True
    }


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenPayload(BaseModel):
    sub: Optional[str] = None
    exp: Optional[int] = None


class MessageCreate(BaseModel):
    receiver_username: str
    content: str


class MessageOut(BaseModel):
    id: int
    sender_id: int
    sender_username: Optional[str] = None
    receiver_id: int
    receiver_username: Optional[str] = None
    content: str
    created_at: datetime

    model_config = {
        "from_attributes": True
    }


class ConversationOut(BaseModel):
    username: str
    user_id: int
    last_message: Optional[str] = None
    last_message_time: Optional[datetime] = None
    unread_count: int = 0
    
    
    
    
