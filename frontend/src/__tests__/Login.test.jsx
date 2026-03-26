import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Login from '../components/Login'

// Mock del servicio auth
vi.mock('../services/auth', () => ({
  login: vi.fn()
}))

import { login } from '../services/auth'

describe('Login Component', () => {
  it('renders login form', () => {
    const mockOnLogin = vi.fn()
    const mockOnGoToRegister = vi.fn()
    render(<Login onLogin={mockOnLogin} onGoToRegister={mockOnGoToRegister} />)

    expect(screen.getByPlaceholderText('username')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  it('calls onLogin on successful login', async () => {
    login.mockResolvedValue({ access_token: 'token123', username: 'testuser' })
    const mockOnLogin = vi.fn()
    const mockOnGoToRegister = vi.fn()
    render(<Login onLogin={mockOnLogin} onGoToRegister={mockOnGoToRegister} />)

    fireEvent.change(screen.getByPlaceholderText('username'), { target: { value: 'testuser' } })
    fireEvent.change(screen.getByPlaceholderText('password'), { target: { value: 'testpass' } })
    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    await waitFor(() => {
      expect(mockOnLogin).toHaveBeenCalledWith('token123', 'testuser')
    })
  })

  it('shows error on failed login', async () => {
    login.mockRejectedValue({ response: { data: { detail: 'Invalid credentials' } } })
    const mockOnLogin = vi.fn()
    const mockOnGoToRegister = vi.fn()
    render(<Login onLogin={mockOnLogin} onGoToRegister={mockOnGoToRegister} />)

    fireEvent.change(screen.getByPlaceholderText('username'), { target: { value: 'testuser' } })
    fireEvent.change(screen.getByPlaceholderText('password'), { target: { value: 'wrongpass' } })
    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument()
    })
  })

  it('calls onGoToRegister when link is clicked', () => {
    const mockOnLogin = vi.fn()
    const mockOnGoToRegister = vi.fn()
    render(<Login onLogin={mockOnLogin} onGoToRegister={mockOnGoToRegister} />)

    fireEvent.click(screen.getByText('Regístrate aquí'))
    expect(mockOnGoToRegister).toHaveBeenCalled()
  })
})