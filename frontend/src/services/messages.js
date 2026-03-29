import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const getAuthHeaders = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`
  }
})

export async function sendMessage(receiverUsername, content, token) {
  const res = await axios.post(
    `${API}/messages`,
    { receiver_username: receiverUsername, content },
    getAuthHeaders(token)
  )
  return res.data
}

export async function getConversations(token) {
  const res = await axios.get(
    `${API}/messages/conversations`,
    getAuthHeaders(token)
  )
  return res.data
}

export async function getMessages(username, token) {
  const res = await axios.get(
    `${API}/messages/${username}`,
    getAuthHeaders(token)
  )
  return res.data
}
