import React from 'react'
import './ChatList.css'

export default function ChatList({ conversations, onSelectChat, onNewMessage }) {
  return (
    <div className="chat-list">
      <div className="chat-list-header">
        <h3>Conversaciones</h3>
        <button className="new-message-btn" onClick={onNewMessage}>
          + Nuevo mensaje
        </button>
      </div>
      
      {conversations.length === 0 ? (
        <div className="no-conversations">
          <p>No tienes conversaciones aún.</p>
          <p>¡Inicia una nueva!</p>
        </div>
      ) : (
        <ul className="conversation-list">
          {conversations.map((conv) => (
            <li 
              key={conv.user_id} 
              className="conversation-item"
              onClick={() => onSelectChat(conv)}
            >
              <div className="avatar">
                {conv.username.charAt(0).toUpperCase()}
              </div>
              <div className="conversation-info">
                <div className="conversation-header">
                  <span className="username">{conv.username}</span>
                  {conv.last_message_time && (
                    <span className="time">
                      {new Date(conv.last_message_time).toLocaleDateString()}
                    </span>
                  )}
                </div>
                {conv.last_message && (
                  <p className="last-message">
                    {conv.last_message.length > 40 
                      ? conv.last_message.substring(0, 40) + '...' 
                      : conv.last_message}
                  </p>
                )}
              </div>
              {conv.unread_count > 0 && (
                <span className="unread-badge">{conv.unread_count}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
