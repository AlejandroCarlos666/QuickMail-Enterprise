import React, { useState, useEffect, useRef } from 'react'
import { getMessages, sendMessage } from '../services/messages'
import './ChatWindow.css'

export default function ChatWindow({ username, currentUser, token, onBack }) {
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    loadMessages()
  }, [username])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadMessages = async () => {
    if (!token || !username) return
    setLoading(true)
    setError('')
    try {
      const data = await getMessages(username, token)
      setMessages(data)
    } catch (err) {
      setError('Error al cargar mensajes')
    } finally {
      setLoading(false)
    }
  }

  const handleSend = async (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return
    
    setError('')
    try {
      const message = await sendMessage(username, newMessage.trim(), token)
      setMessages([...messages, message])
      setNewMessage('')
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al enviar mensaje')
    }
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString()
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <div className="chat-user-info">
          <div className="avatar-small">
            {username.charAt(0).toUpperCase()}
          </div>
          <span className="chat-username">{username}</span>
        </div>
      </div>

      <div className="messages-container">
        {loading ? (
          <div className="loading">Cargando mensajes...</div>
        ) : error && messages.length === 0 ? (
          <div className="error">{error}</div>
        ) : messages.length === 0 ? (
          <div className="no-messages">
            <p>No hay mensajes con {username}</p>
            <p>¡Envía el primero!</p>
          </div>
        ) : (
          <>
            {messages.map((msg, index) => {
              const isSent = msg.sender_id === currentUser.id
              const showDate = index === 0 || 
                formatDate(messages[index - 1].created_at) !== formatDate(msg.created_at)
              
              return (
                <React.Fragment key={msg.id}>
                  {showDate && (
                    <div className="date-separator">
                      {formatDate(msg.created_at)}
                    </div>
                  )}
                  <div className={`message ${isSent ? 'sent' : 'received'}`}>
                    <div className="message-content">
                      {msg.content}
                    </div>
                    <div className="message-time">
                      {formatTime(msg.created_at)}
                    </div>
                  </div>
                </React.Fragment>
              )
            })}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <form className="message-input-container" onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="message-input"
        />
        <button type="submit" className="send-btn" disabled={!newMessage.trim()}>
          Enviar
        </button>
      </form>
    </div>
  )
}
