import { useEffect, useState } from 'react'
import { AuthContext } from './auth-context'
import {
  api,
  clearSession,
  getStoredUser,
  getToken,
  saveSession,
  saveUser,
} from '../services/api'

function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    getToken() ? getStoredUser() : null
  )

  // Se o token expirar em qualquer chamada, desloga automaticamente.
  useEffect(() => {
    function handleExpired() {
      setUser(null)
    }

    window.addEventListener('auth:expired', handleExpired)

    return () => window.removeEventListener('auth:expired', handleExpired)
  }, [])

  function startSession(data) {
    const { token, id, name, email } = data
    const loggedUser = { id, name, email }

    saveSession(token, loggedUser)
    setUser(loggedUser)
  }

  async function login(email, password) {
    const data = await api('/auth/login', {
      method: 'POST',
      body: { email, password },
      auth: false,
    })

    startSession(data)
  }

  async function register(name, email, password) {
    const data = await api('/auth/register', {
      method: 'POST',
      body: { name, email, password },
      auth: false,
    })

    startSession(data)
  }

  function logout() {
    clearSession()
    setUser(null)
  }

  function updateUser(changes) {
    setUser((current) => {
      const updated = { ...current, ...changes }
      saveUser(updated)
      return updated
    })
  }

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
