# QuickMail - Mini Gmail Implementation

## Overview
QuickMail is a mini Gmail clone that allows users to send and receive messages after authentication. The application features a complete chat interface with conversation management.

## Architecture

### Backend Structure (FastAPI)

#### Router-Based Architecture
The backend has been refactored to use a scalable router-based architecture:

```
backend/app/
├── routers/
│   ├── __init__.py
│   ├── auth.py          # Authentication endpoints
│   └── messages.py      # Message/chat endpoints
├── main.py              # Main app with router registration
├── models.py            # SQLAlchemy models (User, Message)
├── schemas.py           # Pydantic schemas
├── crud.py              # Database operations
├── auth.py              # Authentication utilities
└── database.py          # Database configuration
```

#### API Endpoints

**Authentication Routes** (`/`)
- `POST /register` - Register new user
- `POST /login` - Login and get tokens
- `POST /refresh` - Refresh access token
- `GET /me` - Get current user info

**Message Routes** (`/messages`)
- `POST /messages` - Send a message to another user
- `GET /messages/conversations` - Get all conversations
- `GET /messages/{username}` - Get messages with specific user

### Frontend Structure (React + Vite)

```
frontend/src/
├── components/
│   ├── Login.jsx              # Login form
│   ├── Register.jsx           # Registration form
│   ├── ChatPage.jsx           # Main chat interface
│   ├── ChatList.jsx           # Conversation list sidebar
│   ├── ChatWindow.jsx         # Message display and input
│   └── NewMessageModal.jsx    # Modal to start new conversation
├── services/
│   ├── auth.js                # Authentication API calls
│   └── messages.js            # Message API calls
├── App.jsx                    # Main app with routing
└── main.jsx                   # App entry point
```

## Key Features Implemented

### 1. Chat UI (✅ Completed)
- **ChatList Component**: Displays all conversations with:
  - User avatars (first letter of username)
  - Last message preview
  - Timestamp
  - Unread count badge (placeholder)
  - "New Message" button

- **ChatWindow Component**: Shows messages with:
  - Message bubbles (sent/received styling)
  - Date separators
  - Timestamps
  - Auto-scroll to latest message
  - Message input field

- **NewMessageModal Component**: Allows starting new conversations:
  - Username input field
  - Message content textarea
  - Form validation

### 2. Redirect After Login (✅ Completed)
- After successful login, users are automatically redirected to `/chats`
- Token and username are stored in localStorage
- Protected routes ensure unauthenticated users can't access chat
- Automatic redirect to login if not authenticated

### 3. Message API with Routers (✅ Completed)

#### Backend Router Structure
- **auth.py router**: Handles all authentication logic
  - Separated from main.py for better organization
  - Includes `get_current_user` dependency
  
- **messages.py router**: Handles all message operations
  - Uses `/messages` prefix
  - Imports `get_current_user` from auth router
  - Clean separation of concerns

#### Message Flow
1. User enters username in NewMessageModal
2. Frontend calls `sendMessage(username, content, token)`
3. Backend validates receiver exists
4. Message is stored in database
5. Frontend refreshes conversation list
6. Chat window opens with the conversation

## Database Schema

### User Model
```python
class User:
    id: int (PK)
    username: str (unique)
    password_hash: str
    salt: str
    created_at: datetime
```

### Message Model
```python
class Message:
    id: int (PK)
    sender_id: int (FK -> User)
    receiver_id: int (FK -> User)
    content: str
    created_at: datetime
```

## Authentication Flow

1. **Registration**:
   - User submits username/password
   - Backend hashes password with salt
   - User created in database
   - User redirected to login

2. **Login**:
   - User submits credentials
   - Backend verifies password
   - JWT tokens generated (access + refresh)
   - Tokens stored in localStorage
   - User redirected to `/chats`

3. **Protected Routes**:
   - All message endpoints require Bearer token
   - `get_current_user` dependency validates token
   - Returns user object for use in endpoints

## Running the Application

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Backend runs on: `http://localhost:8000`

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: `http://localhost:5173`

## Environment Variables

### Backend (.env)
```
DATABASE_URL=sqlite:///./auth.db
SECRET_KEY=super-secret-key-change-in-production
CORS_ORIGINS=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000
```

## Code Quality Features

### SOLID Principles Applied

1. **Single Responsibility**:
   - Each component has one clear purpose
   - Routers separate auth from messages
   - Services separate API calls from components

2. **Open/Closed**:
   - Easy to add new routers without modifying main.py
   - New message types can be added without changing existing code

3. **Dependency Inversion**:
   - Components depend on service abstractions
   - Routers use dependency injection for database and auth

### Scalability Features

- **Router-based architecture**: Easy to add new feature modules
- **Service layer**: API calls centralized and reusable
- **Component composition**: Reusable UI components
- **Token-based auth**: Stateless, scalable authentication

## Testing

### Backend Tests
```bash
cd backend
pytest tests/
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## Future Enhancements

1. **Real-time messaging**: WebSocket integration
2. **Read receipts**: Track message read status
3. **Typing indicators**: Show when user is typing
4. **File attachments**: Send images and files
5. **Group chats**: Multi-user conversations
6. **Search**: Search messages and users
7. **Notifications**: Browser notifications for new messages

## Security Considerations

- Passwords are hashed with bcrypt and salt
- JWT tokens for stateless authentication
- CORS configured for specific origins
- SQL injection prevented by SQLAlchemy ORM
- XSS prevented by React's automatic escaping

## API Documentation

Once the backend is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
