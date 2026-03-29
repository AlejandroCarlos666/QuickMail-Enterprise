import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import ChatPage from './components/ChatPage'
import './App.css'

export default function App() {
  const [accessToken, setAccessToken] = useState(null)
  const [username, setUsername] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const storedToken = localStorage.getItem('access_token')
    const storedUsername = localStorage.getItem('username')
    if (storedToken && storedUsername) {
      setAccessToken(storedToken)
      setUsername(storedUsername)
    }
  }, [])

  const handleLogin = (token, user) => {
    setAccessToken(token)
    setUsername(user)
    localStorage.setItem('access_token', token)
    localStorage.setItem('username', user)
    navigate('/chats')
  }

  const handleLogout = () => {
    setAccessToken(null)
    setUsername(null)
    localStorage.removeItem('access_token')
    localStorage.removeItem('username')
    navigate('/')
  }

  return (
    <div className="app-container">
      <Routes>
        <Route
          path="/"
          element={
            accessToken ? (
              <Navigate to="/chats" replace />
            ) : (
              <AuthPage
                onLogin={handleLogin}
                username={username}
                accessToken={accessToken}
              />
            )
          }
        />
        <Route
          path="/chats"
          element={
            accessToken ? (
              <ChatPage
                username={username}
                token={accessToken}
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </div>
  )
}

function AuthPage({ onLogin, username, accessToken }) {
  const [view, setView] = useState('login')

  const handleGoToRegister = () => {
    setView('register')
  }

  const handleGoToLogin = () => {
    setView('login')
  }

  return (
    <div className="app-generally" >
      <h1>Bienvenidos a QuickMail</h1>

      {view === 'login' ? (
        <div>
          <Login
            onLogin={(token, user) => onLogin(token, user)}
            onGoToRegister={handleGoToRegister}
          />
        </div>
      ) : (
        <div>
          <Register
            onRegisterSuccess={handleGoToLogin}
            onGoToLogin={handleGoToLogin}
          />
        </div>
      )}

      <footer className="app-footer">
        <p>SOLID en UI: componentes con responsabilidad única, separación de servicios y lógica, fácil expansión.</p>
      </footer>
    </div>
  )
}
