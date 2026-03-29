import React, {useState} from 'react'
import { login } from '../services/auth'
import './Login.css'

export default function Login({onLogin, onGoToRegister}){
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState(null)
  const [loading, setLoading] = useState(false)
  
  const onSubmit=async e=>{
    e.preventDefault()
    setLoading(true)
    try{
      const data = await login(username,password)
      onLogin(data.access_token, username)
    }catch(err){
      setMsg(err.response?.data?.detail || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-card">
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
        <input className="login-input" placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} required />
        <input className="login-input" placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="login-button" disabled={loading}>
          {loading ? 'Cargando...' : 'Login'}
        </button>
      </form>
      {msg && <div className="login-message">{msg}</div>}
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        ¿No tienes cuenta? <a href="#" onClick={e => { e.preventDefault(); onGoToRegister(); }} style={{ color: '#007bff', textDecoration: 'none', cursor: 'pointer' }}>Regístrate aquí</a>
      </p>
    </div>
  )
}
