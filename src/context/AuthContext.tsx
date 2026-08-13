'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'

export type AdminRole = 'admin' | 'commercial'
export type Role = 'super_admin' | AdminRole

// Vrai pour les rôles ayant les droits d'administration complets.
// super_admin existe uniquement en base (permissions/RLS) et est géré
// comme un admin côté interface : jamais exposé dans les menus ni les listes.
export function isAdminLevel(role?: string | null): boolean {
  return role === 'admin' || role === 'super_admin'
}

export interface AdminUser {
  id: string
  username: string
  name: string
  password: string
  role: AdminRole
  createdAt: string
}

export interface AdminSession {
  id: string
  email: string
  name: string
  role: Role
}

interface AuthContextType {
  isAuthenticated: boolean
  currentUser: AdminSession | null
  users: AdminUser[]
  maintenanceMode: boolean
  login: (email: string, password: string) => Promise<AdminSession | null>
  logout: () => Promise<void>
  createUser: (user: Omit<AdminUser, 'id' | 'createdAt'>) => boolean
  updateUser: (id: string, updates: Partial<Omit<AdminUser, 'id' | 'createdAt'>>) => void
  deleteUser: (id: string) => void
  toggleMaintenanceMode: () => void
}

const USERS_KEY = 'shopera-users'
const AUTH_KEY = 'shopera-current-user'
const MAINTENANCE_KEY = 'shopera-maintenance'

function loadUsers(): AdminUser[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return []
    return parsed
  } catch {
    return []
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
  const [currentUser, setCurrentUser] = useState<AdminSession | null>(null)
  const [users, setUsers] = useState<AdminUser[]>([])
  const [maintenanceMode, setMaintenanceMode] = useState(false)

  // Hydratation depuis localStorage et validation du cookie de session
  useEffect(() => {
    let isMounted = true

    async function initializeAuth() {
      setMounted(true)
      const loadedUsers = loadUsers()
      setUsers(loadedUsers)
      setMaintenanceMode(loadMaintenance())

      try {
        const response = await fetch('/api/admin/me')
        if (!isMounted) return
        if (response.ok) {
          const data = await response.json()
          setCurrentUser(data.user)
          setIsAuthenticated(true)
          return
        }
      } catch {
        // ignore network errors
      }

      if (isMounted) {
        setCurrentUser(null)
        setIsAuthenticated(false)
      }
    }

    initializeAuth()

    return () => {
      isMounted = false
    }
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
    async (email: string, password: string): Promise<AdminSession | null> => {
      try {
        const response = await fetch('/api/admin/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        })

        if (!response.ok) {
          return null
        }

        const data = await response.json()
        if (data.user) {
          setCurrentUser(data.user)
          setIsAuthenticated(true)
          return data.user as AdminSession
        }
      } catch {
        // ignore
      }

      return null
    },
    []
  )

  const logout = useCallback(async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
      })
    } catch {
      // ignore
    }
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