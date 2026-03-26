import React, {useState} from 'react'
import { login } from '../services/auth'
import './Login.css'

export default function Login({onLogin, onGoToRegister}){
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState(null)
  const onSubmit=async e=>{
    e.preventDefault()
    try{
      const data = await login(username,password)
      onLogin(data.access_token, username)
      setMsg('Logged in')
    }catch(err){
      setMsg(err.response?.data?.detail || 'Error')
    }
  }

  return (
    <div className="login-card">
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
        <input className="login-input" placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="login-input" placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="login-button">Login</button>
      </form>
      {msg && <div className="login-message">{msg}</div>}
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        ¿No tienes cuenta? <a href="#" onClick={e => { e.preventDefault(); onGoToRegister(); }} style={{ color: '#007bff', textDecoration: 'none', cursor: 'pointer' }}>Regístrate aquí</a>
      </p>
    </div>
  )
}
