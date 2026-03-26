import React, {useState} from 'react'
import { register } from '../services/auth'
import './Register.css'

export default function Register({onRegisterSuccess, onGoToLogin}){
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState(null)
  const onSubmit=async e=>{
    e.preventDefault()
    try{
      await register(username,password)
      setMsg('Registered successfully, redirecting to login...')
      setTimeout(() => onRegisterSuccess(), 1500)
    }catch(err){
      setMsg(err.response?.data?.detail || 'Error')
    }
  }

  return (
    <div className="register-card">
      <h2>Register</h2>
      <form onSubmit={onSubmit}>
        <input className="register-input" placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="register-input" placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="register-button">Register</button>
      </form>
      {msg && <div className="register-message">{msg}</div>}
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        ¿Ya tienes cuenta? <a href="#" onClick={e => { e.preventDefault(); onGoToLogin(); }} style={{ color: '#28a745', textDecoration: 'none', cursor: 'pointer' }}>Inicia sesión aquí</a>
      </p>
    </div>
  )
}
