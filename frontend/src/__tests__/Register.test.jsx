import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Register from '../components/Register'

// Mock del servicio auth
vi.mock('../services/auth', () => ({
  register: vi.fn()
}))

import { register } from '../services/auth'

describe('Register Component', () => {
  it('renders register form', () => {
    const mockOnRegisterSuccess = vi.fn()
    const mockOnGoToLogin = vi.fn()
    render(<Register onRegisterSuccess={mockOnRegisterSuccess} onGoToLogin={mockOnGoToLogin} />)

    expect(screen.getByPlaceholderText('username')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument()
  })

  it('calls onRegisterSuccess on successful register', async () => {
    register.mockResolvedValue({})
    const mockOnRegisterSuccess = vi.fn()
    const mockOnGoToLogin = vi.fn()
    render(<Register onRegisterSuccess={mockOnRegisterSuccess} onGoToLogin={mockOnGoToLogin} />)

    fireEvent.change(screen.getByPlaceholderText('username'), { target: { value: 'testuser' } })
    fireEvent.change(screen.getByPlaceholderText('password'), { target: { value: 'testpass' } })
    fireEvent.click(screen.getByRole('button', { name: /register/i }))

    await waitFor(() => {
      expect(screen.getByText('Registered successfully, redirecting to login...')).toBeInTheDocument()
    })
    // Simular el timeout
    await waitFor(() => {
      expect(mockOnRegisterSuccess).toHaveBeenCalled()
    }, { timeout: 2000 })
  })

  it('shows error on failed register', async () => {
    register.mockRejectedValue({ response: { data: { detail: 'Username already registered' } } })
    const mockOnRegisterSuccess = vi.fn()
    const mockOnGoToLogin = vi.fn()
    render(<Register onRegisterSuccess={mockOnRegisterSuccess} onGoToLogin={mockOnGoToLogin} />)

    fireEvent.change(screen.getByPlaceholderText('username'), { target: { value: 'testuser' } })
    fireEvent.change(screen.getByPlaceholderText('password'), { target: { value: 'testpass' } })
    fireEvent.click(screen.getByRole('button', { name: /register/i }))

    await waitFor(() => {
      expect(screen.getByText('Username already registered')).toBeInTheDocument()
    })
  })

  it('calls onGoToLogin when link is clicked', () => {
    const mockOnRegisterSuccess = vi.fn()
    const mockOnGoToLogin = vi.fn()
    render(<Register onRegisterSuccess={mockOnRegisterSuccess} onGoToLogin={mockOnGoToLogin} />)

    fireEvent.click(screen.getByText('Inicia sesión aquí'))
    expect(mockOnGoToLogin).toHaveBeenCalled()
  })
})