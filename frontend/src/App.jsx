import React, { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import './App.css'

export default function App() {
  const [accessToken, setAccessToken] = useState(null)
  const [username, setUsername] = useState(null)
  const [view, setView] = useState('login') // 'login' o 'register'

  const handleLogin = (token, user) => {
    setAccessToken(token)
    setUsername(user)
  }

  const handleLogout = () => {
    setAccessToken(null)
    setUsername(null)
    setView('login')
  }

  const handleGoToRegister = () => {
    setView('register')
  }

  const handleGoToLogin = () => {
    setView('login')
  }

  return (
    <div className="app-container">
      <h1>Bienvenidos a nuestros servicios </h1>

      {accessToken ? (
        <div>
          <p>Bienvenido <strong>{username}</strong></p>
          <p style={{ wordBreak: 'break-word' }}>Token: {accessToken}</p>
          <button onClick={handleLogout}>Cerrar sesión</button>
        </div>
      ) : view === 'login' ? (
        <div>
          <Login onLogin={data => handleLogin(data.access_token, data.username || 'unknown')} onGoToRegister={handleGoToRegister} />
        </div>
      ) : (
        <div>
          <Register onRegisterSuccess={handleGoToLogin} onGoToLogin={handleGoToLogin} />
        </div>
      )}

      <footer className="app-footer">
        <p>SOLID en UI: componentes con responsabilidad única, separación de servicios y lógica, fácil expansión.</p>
      </footer>
    </div>
  )
}
