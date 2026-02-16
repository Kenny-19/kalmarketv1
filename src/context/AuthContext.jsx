import { createContext, useContext, useEffect, useState } from 'react'
import { seedUsers } from '../data/users.js'

const AuthContext = createContext(null)

const AUTH_STORAGE_KEY = 'mymarket_auth_v1'
const USERS_STORAGE_KEY = 'mymarket_users_v1'

function loadUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_STORAGE_KEY)
    if (!raw) return seedUsers
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return seedUsers
    return parsed
  } catch {
    return seedUsers
  }
}

function saveUsers(users) {
  try {
    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
  } catch {
    // ignore
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [users, setUsers] = useState(seedUsers)

  useEffect(() => {
    setUsers(loadUsers())
    try {
      const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed && parsed.email) {
          setUser(parsed)
        }
      }
    } catch {
      // ignore
    }
  }, [])

  const persistUser = (nextUser) => {
    setUser(nextUser)
    try {
      if (nextUser) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser))
      } else {
        window.localStorage.removeItem(AUTH_STORAGE_KEY)
      }
    } catch {
      // ignore
    }
  }

  const login = (email, password) => {
    const list = loadUsers()
    const found = list.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    )
    if (!found) {
      return { ok: false, message: "Identifiants incorrects (utilisez par ex. demo@mymarket.test / demo1234)." }
    }
    const { password: _, ...safeUser } = found
    persistUser(safeUser)
    return { ok: true }
  }

  const register = (name, email, password) => {
    const list = loadUsers()
    const exists = list.some(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    )
    if (exists) {
      return { ok: false, message: 'Un compte existe déjà avec cet email.' }
    }
    const newUser = {
      id: `u${Date.now()}`,
      name,
      email,
      password,
    }
    const nextUsers = [...list, newUser]
    setUsers(nextUsers)
    saveUsers(nextUsers)
    const { password: _, ...safeUser } = newUser
    persistUser(safeUser)
    return { ok: true }
  }

  const logout = () => {
    persistUser(null)
  }

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    register,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth doit être utilisé dans AuthProvider')
  }
  return ctx
}

