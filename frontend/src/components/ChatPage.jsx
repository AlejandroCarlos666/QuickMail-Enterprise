import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ChatList from './ChatList'
import ChatWindow from './ChatWindow'
import NewMessageModal from './NewMessageModal'
import { getConversations, sendMessage } from '../services/messages'
import { get } from '../services/auth'
import './ChatPage.css'

export default function ChatPage({ username, token, onLogout }) {
  const navigate = useNavigate()
  const [conversations, setConversations] = useState([])
  const [selectedChat, setSelectedChat] = useState(null)
  const [showNewMessageModal, setShowNewMessageModal] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (token) {
      loadUserData()
    }
  }, [token])

  useEffect(() => {
    if (token && currentUser) {
      loadConversations()
    }
  }, [token, selectedChat, currentUser])

  const loadUserData = async () => {
    if (!token) return
    try {
      const user = await get(token)
      setCurrentUser(user)
      setLoading(false)
    } catch (err) {
      console.error('Error loading user:', err)
      // Si el token es inválido, hacer logout
      if (err.response?.status === 401) {
        console.log('Token inválido, cerrando sesión...')
        onLogout()
      } else {
        setError('Error al cargar usuario')
        setLoading(false)
      }
    }
  }

  const loadConversations = async () => {
    if (!token) return
    setError('')
    try {
      const data = await getConversations(token)
      setConversations(data)
    } catch (err) {
      console.error('Error loading conversations:', err)
      setError('Error al cargar conversaciones')
    }
  }

  const handleSelectChat = (conv) => {
    setSelectedChat(conv)
  }

  const handleNewMessage = () => {
    setShowNewMessageModal(true)
  }

  const handleSendMessage = async (receiverUsername, content) => {
    try {
      await sendMessage(receiverUsername, content, token)
      await loadConversations()
      
      const existingConv = conversations.find(c => c.username === receiverUsername)
      if (existingConv) {
        setSelectedChat(existingConv)
      } else {
        const newConv = {
          username: receiverUsername,
          user_id: null
        }
        setSelectedChat(newConv)
      }
    } catch (err) {
      throw err
    }
  }

  const handleBack = () => {
    setSelectedChat(null)
    loadConversations()
  }

  const handleLogout = () => {
    onLogout()
    navigate('/')
  }

  if (!currentUser) {
    return <div className="chat-page-loading">Cargando...</div>
  }

  return (
    <div className="chat-page">
      <div className="chat-sidebar">
        <div className="sidebar-header">
          <h1>QuickMail</h1>
          <div className="user-info">
            <span>@{username}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </div>
        </div>
        <ChatList
          conversations={conversations}
          onSelectChat={handleSelectChat}
          onNewMessage={handleNewMessage}
        />
      </div>

      <div className="chat-main">
        {selectedChat ? (
          <ChatWindow
            username={selectedChat.username}
            currentUser={currentUser}
            token={token}
            onBack={handleBack}
          />
        ) : (
          <div className="no-chat-selected">
            <div className="welcome-content">
              <h2>Bienvenido a QuickMail</h2>
              <p>Selecciona una conversación o inicia una nueva</p>
              <button 
                className="start-chat-btn"
                onClick={handleNewMessage}
              >
                + Nuevo mensaje
              </button>
            </div>
          </div>
        )}
      </div>

      {showNewMessageModal && (
        <NewMessageModal
          onClose={() => setShowNewMessageModal(false)}
          onSend={handleSendMessage}
        />
      )}
    </div>
  )
}
