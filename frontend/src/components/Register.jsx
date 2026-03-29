import React, {useState} from 'react'
import { register } from '../services/auth'
import './Register.css'

export default function Register({onRegisterSuccess, onGoToLogin}){
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState(null)
  const [loading, setLoading] = useState(false)
  
  const onSubmit=async e=>{
    e.preventDefault()
    setLoading(true)
    try{
      await register(username,password)
      setMsg('Registro exitoso, redireccionando...')
      setTimeout(() => onRegisterSuccess(), 1500)
    }catch(err){
      setMsg(err.response?.data?.detail || 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-card">
      <h2>Register</h2>
      <form onSubmit={onSubmit}>
        <input className="register-input" placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} required />
        <input className="register-input" placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="register-button" disabled={loading}>
          {loading ? 'Cargando...' : 'Register'}
        </button>
      </form>
      {msg && <div className="register-message">{msg}</div>}
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        ¿Ya tienes cuenta? <a href="#" onClick={e => { e.preventDefault(); onGoToLogin(); }} style={{ color: '#28a745', textDecoration: 'none', cursor: 'pointer' }}>Inicia sesión aquí</a>
      </p>
    </div>
  )
}
