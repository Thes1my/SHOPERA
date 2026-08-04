'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'

export type AdminRole = 'superadmin' | 'admin' | 'commercial'

export interface AdminUser {
  id: string
  username: string
  name: string
  password: string
  role: AdminRole
  createdAt: string
}

interface AuthContextType {
  isAuthenticated: boolean
  currentUser: AdminUser | null
  users: AdminUser[]
  maintenanceMode: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
  createUser: (user: Omit<AdminUser, 'id' | 'createdAt'>) => boolean
  updateUser: (id: string, updates: Partial<Omit<AdminUser, 'id' | 'createdAt'>>) => void
  deleteUser: (id: string) => void
  toggleMaintenanceMode: () => void
}

const USERS_KEY = 'shopera-users'
const AUTH_KEY = 'shopera-current-user'
const MAINTENANCE_KEY = 'shopera-maintenance'

const DEFAULT_SUPERADMIN: AdminUser = {
  id: 'superadmin-1',
  username: 'superadmin',
  name: 'Super Admin',
  password: 'adminpassword',
  role: 'superadmin',
  createdAt: '2024-01-01T00:00:00.000Z',
}

function loadUsers(): AdminUser[] {
  if (typeof window === 'undefined') return [DEFAULT_SUPERADMIN]
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_SUPERADMIN]))
      return [DEFAULT_SUPERADMIN]
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return [DEFAULT_SUPERADMIN]
    return parsed
  } catch {
    return [DEFAULT_SUPERADMIN]
  }
}

function loadCurrentUser(): AdminUser | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function loadMaintenance(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return localStorage.getItem(MAINTENANCE_KEY) === 'true'
  } catch {
    return false
  }
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null)
  const [users, setUsers] = useState<AdminUser[]>([DEFAULT_SUPERADMIN])
  const [maintenanceMode, setMaintenanceMode] = useState(false)

  // Hydratation depuis localStorage (un seul passage, côté client uniquement)
  useEffect(() => {
    setMounted(true)
    const loadedUsers = loadUsers()
    const loadedUser = loadCurrentUser()
    const loadedMaintenance = loadMaintenance()
    setUsers(loadedUsers)
    setCurrentUser(loadedUser)
    setIsAuthenticated(!!loadedUser)
    setMaintenanceMode(loadedMaintenance)
  }, [])

  // Persistance users (seulement après montage)
  useEffect(() => {
    if (!mounted) return
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
    } catch {}
  }, [users, mounted])

  // Persistance currentUser (seulement après montage)
  useEffect(() => {
    if (!mounted) return
    try {
      if (currentUser) {
        localStorage.setItem(AUTH_KEY, JSON.stringify(currentUser))
      } else {
        localStorage.removeItem(AUTH_KEY)
      }
    } catch {}
  }, [currentUser, mounted])

  // Persistance maintenanceMode (seulement après montage)
  useEffect(() => {
    if (!mounted) return
    try {
      localStorage.setItem(MAINTENANCE_KEY, String(maintenanceMode))
    } catch {}
  }, [maintenanceMode, mounted])

  const login = useCallback(
    (username: string, password: string): boolean => {
      const user = users.find(
        (u) => u.username === username && u.password === password
      )
      if (user) {
        setCurrentUser(user)
        setIsAuthenticated(true)
        return true
      }
      return false
    },
    [users]
  )

  const logout = useCallback(() => {
    setCurrentUser(null)
    setIsAuthenticated(false)
  }, [])

  const createUser = useCallback(
    (user: Omit<AdminUser, 'id' | 'createdAt'>): boolean => {
      if (users.some((u) => u.username === user.username)) {
        return false
      }
      const newUser: AdminUser = {
        ...user,
        id: `user-${Date.now()}`,
        createdAt: new Date().toISOString(),
      }
      setUsers((prev) => [...prev, newUser])
      return true
    },
    [users]
  )

  const updateUser = useCallback(
    (id: string, updates: Partial<Omit<AdminUser, 'id' | 'createdAt'>>) => {
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, ...updates } : u))
      )
      if (currentUser?.id === id) {
        setCurrentUser((prev) => (prev ? { ...prev, ...updates } : prev))
      }
    },
    [currentUser]
  )

  const deleteUser = useCallback(
    (id: string) => {
      setUsers((prev) => prev.filter((u) => u.id !== id))
    },
    []
  )

  const toggleMaintenanceMode = useCallback(() => {
    setMaintenanceMode((prev) => !prev)
  }, [])

  const value: AuthContextType = {
    isAuthenticated,
    currentUser,
    users,
    maintenanceMode,
    login,
    logout,
    createUser,
    updateUser,
    deleteUser,
    toggleMaintenanceMode,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within a <AuthProvider />')
  }
  return context
}