import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '../App'

// Mock del servicio auth
vi.mock('../services/auth', () => ({
  login: vi.fn(),
  register: vi.fn()
}))

import { login, register } from '../services/auth'

describe('App Integration', () => {
  it('shows login by default', () => {
    render(<App />)
    expect(screen.getByText('Login')).toBeInTheDocument()
    expect(screen.queryByText('Register')).not.toBeInTheDocument()
  })

  it('switches to register view', () => {
    render(<App />)
    fireEvent.click(screen.getByText('Regístrate aquí'))
    expect(screen.getByText('Register')).toBeInTheDocument()
    expect(screen.queryByText('Login')).not.toBeInTheDocument()
  })

  it('completes full flow: register then login', async () => {
    register.mockResolvedValue({})
    login.mockResolvedValue({ access_token: 'token123', username: 'testuser' })

    render(<App />)

    // Ir a register
    fireEvent.click(screen.getByText('Regístrate aquí'))

    // Registrar
    fireEvent.change(screen.getByPlaceholderText('username'), { target: { value: 'testuser' } })
    fireEvent.change(screen.getByPlaceholderText('password'), { target: { value: 'testpass' } })
    fireEvent.click(screen.getByRole('button', { name: /register/i }))

    // Esperar redirección a login
    await waitFor(() => {
      expect(screen.getByText('Login')).toBeInTheDocument()
    })

    // Loguear
    fireEvent.change(screen.getByPlaceholderText('username'), { target: { value: 'testuser' } })
    fireEvent.change(screen.getByPlaceholderText('password'), { target: { value: 'testpass' } })
    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    // Ver bienvenida
    await waitFor(() => {
      expect(screen.getByText('Bienvenido testuser')).toBeInTheDocument()
      expect(screen.getByText('token123')).toBeInTheDocument()
    })
  })
})