import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { authService } from '../services/authService'

const SESSION_KEY = 'cursify.session'

const readStoredSession = () => {
  try {
    const stored = window.localStorage.getItem(SESSION_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

const storeSession = (user) => {
  try {
    if (user) {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    } else {
      window.localStorage.removeItem(SESSION_KEY)
    }
  } catch {
    // La sesión sigue activa en memoria aunque el navegador bloquee el storage.
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredSession)

  const login = useCallback(async (credentials) => {
    const nextUser = await authService.login(credentials)
    setUser(nextUser)
    storeSession(nextUser)
    return nextUser
  }, [])

  const register = useCallback(async (payload) => {
    const nextUser = await authService.register(payload)
    setUser(nextUser)
    storeSession(nextUser)
    return nextUser
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    storeSession(null)
  }, [])

  const requestPasswordReset = useCallback(
    (email) => authService.requestPasswordReset(email),
    [],
  )

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      requestPasswordReset,
    }),
    [user, login, register, logout, requestPasswordReset],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
