import React, { useState } from 'react'
import './NewMessageModal.css'

export default function NewMessageModal({ onClose, onSend }) {
  const [receiver, setReceiver] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!receiver.trim()) {
      setError('Ingresa el nombre de usuario')
      return
    }
    if (!message.trim()) {
      setError('Ingresa el mensaje')
      return
    }
    onSend(receiver.trim(), message.trim())
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Nuevo Mensaje</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="receiver">Para:</label>
            <input
              id="receiver"
              type="text"
              placeholder="Nombre de usuario"
              value={receiver}
              onChange={(e) => setReceiver(e.target.value)}
              autoFocus
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Mensaje:</label>
            <textarea
              id="message"
              placeholder="Escribe tu mensaje..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="send-btn">
              Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
