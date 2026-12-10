import { createContext, useContext, useEffect, useState } from 'react'
import { ADMIN_CONFIG } from '../config/admin'

const AuthContext = createContext()
const USERS_KEY = 'careerup-users'
const SESSION_KEY = 'careerup-user'

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem(SESSION_KEY)
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch {
        localStorage.removeItem(SESSION_KEY)
      }
    }
    setLoading(false)
  }, [])

  const setSession = (u) => {
    setUser(u)
    if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u))
    else localStorage.removeItem(SESSION_KEY)
  }

  // Oddiy foydalanuvchi login (faqat ro'yxatdan o'tganlar)
  const login = async (email, password) => {
    const users = loadUsers()
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    )

    if (!found) {
      return { success: false, error: 'Email yoki parol noto‘g‘ri' }
    }

    if (found.status === 'blocked') {
      return { success: false, error: 'Hisobingiz bloklangan' }
    }

    const sessionUser = {
      id: found.id,
      email: found.email,
      full_name: found.full_name,
      role: found.role,
      avatar_url: found.avatar_url || null,
      company_id: found.company_id || null,
    }
    setSession(sessionUser)
    return { success: true, user: sessionUser }
  }

  // Faqat /admin orqali
  const adminLogin = async (username, password) => {
    if (username.trim() === ADMIN_CONFIG.username && password === ADMIN_CONFIG.password) {
      const adminUser = {
        id: 'admin-1',
        email: ADMIN_CONFIG.email,
        full_name: ADMIN_CONFIG.full_name,
        role: 'admin',
        avatar_url: null,
      }
      setSession(adminUser)
      return { success: true, user: adminUser }
    }
    return { success: false, error: 'Login yoki parol noto‘g‘ri' }
  }

  const register = async (data) => {
    const users = loadUsers()
    const email = data.email.trim().toLowerCase()

    if (users.some((u) => u.email.toLowerCase() === email)) {
      return { success: false, error: 'Bu email allaqachon ro‘yxatdan o‘tgan' }
    }

    if (!data.password || data.password.length < 6) {
      return { success: false, error: 'Parol kamida 6 ta belgidan iborat bo‘lishi kerak' }
    }

    const role = data.role === 'employer' ? 'employer' : 'job_seeker'
    const newUser = {
      id: Date.now().toString(),
      email: data.email.trim(),
      full_name: data.full_name.trim(),
      password: data.password,
      role,
      status: 'active',
      avatar_url: null,
      company_id: null,
      joined: new Date().toISOString().slice(0, 10),
    }

    saveUsers([newUser, ...users])

    const sessionUser = {
      id: newUser.id,
      email: newUser.email,
      full_name: newUser.full_name,
      role: newUser.role,
      avatar_url: null,
    }
    setSession(sessionUser)
    return { success: true, user: sessionUser }
  }

  const logout = () => {
    setSession(null)
  }

  const updateProfile = (updates) => {
    if (!user) return
    const updated = { ...user, ...updates }
    setSession(updated)

    // users ro'yxatini ham yangilash
    const users = loadUsers()
    const idx = users.findIndex((u) => u.id === user.id)
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...updates }
      saveUsers(users)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isDemo: false,
        login,
        adminLogin,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!user,
        isJobSeeker: user?.role === 'job_seeker',
        isEmployer: user?.role === 'employer',
        isAdmin: user?.role === 'admin',
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
