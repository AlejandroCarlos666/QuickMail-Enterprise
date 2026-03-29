import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function register(username, password){
  const res = await axios.post(`${API}/register`, {username, password})
  return res.data
}

export async function login(username, password){
  const res = await axios.post(`${API}/login`, {username, password})
  return res.data
}

export async function refresh(refresh_token){
  const res = await axios.post(`${API}/refresh`, {refresh_token})
  return res.data
}

export async function get(token){
  const res = await axios.get(`${API}/me`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return res.data
}
