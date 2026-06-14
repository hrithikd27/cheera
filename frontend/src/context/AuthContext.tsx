import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { AuthResponse, User } from '../types'
import api from '../services/api'

interface AuthContextType {
  user: AuthResponse | null
  isAuthenticated: boolean
  isAdmin: boolean
  login: (data: AuthResponse) => void
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('cheera_user')
    const token = localStorage.getItem('cheera_token')
    if (stored && token) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('cheera_user')
        localStorage.removeItem('cheera_token')
      }
    }
    setLoading(false)
  }, [])

  const login = (data: AuthResponse) => {
    localStorage.setItem('cheera_token', data.token)
    localStorage.setItem('cheera_user', JSON.stringify(data))
    setUser(data)
  }

  const logout = () => {
    localStorage.removeItem('cheera_token')
    localStorage.removeItem('cheera_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'ADMIN',
      login,
      logout,
      loading,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
