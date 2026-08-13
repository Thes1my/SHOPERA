'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  Plus,
  Pencil,
  Trash2,
  Shield,
} from 'lucide-react'
import Link from 'next/link'
import { useAuth, type AdminRole, isAdminLevel } from '@/context/AuthContext'

const ROLE_LABELS: Record<AdminRole, string> = {
  admin: 'Admin',
  commercial: 'Commercial',
}

const ROLE_STYLES: Record<AdminRole, string> = {
  admin: 'bg-neutral-950 text-white border-zinc-800',
  commercial: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
}

// Normalise le rôle pour l'affichage : super_admin n'est jamais montré dans
// l'interface et apparaît comme un admin classique.
const normalizeDisplayRole = (role: string): AdminRole =>
  role === 'super_admin' ? 'admin' : (role as AdminRole)

interface AdminUserProfile {
  id: string
  email: string
  full_name: string | null
  role: string
  created_at: string | null
}

export default function AdminUsersPage() {
  const { currentUser, deleteUser } = useAuth()
  const [users, setUsers] = useState<AdminUserProfile[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const myRole = currentUser?.role

  useEffect(() => {
    let mounted = true

    async function loadUsers() {
      try {
        const response = await fetch('/api/admin/users')
        const result = await response.json()

        if (!mounted) return

        if (response.ok && Array.isArray(result.users)) {
          setUsers(result.users)
        }
      } catch {
        // ignore fetch errors for now
      } finally {
        if (mounted) setIsLoading(false)
      }
    }

    loadUsers()

    return () => {
      mounted = false
    }
  }, [])

  // Détermine les rôles que l'utilisateur courant peut créer (jamais super_admin)
  const creatableRoles: AdminRole[] =
    isAdminLevel(myRole)
      ? ['admin', 'commercial']
      : []

  // Filtre les utilisateurs visibles selon le rôle :
  // les comptes super_admin sont masqués de la liste (jamais affichés).
  const visibleUsers =
    isAdminLevel(myRole)
      ? users.filter((u) => u.role === 'commercial')
      : []

  const canEdit = (target: AdminUserProfile) => {
    if (isAdminLevel(myRole)) return target.role === 'commercial'
    return false
  }

  const canDelete = (target: AdminUserProfile) => {
    if (target.id === currentUser?.id) return false
    if (isAdminLevel(myRole)) return target.role === 'commercial'
    return false
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      deleteUser(id)
    }
  }

  // Commercial : aucun accès
  if (!isAdminLevel(myRole)) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Shield className="w-16 h-16 text-zinc-700 mb-4" />
        <h2 className="text-xl font-display font-bold text-white mb-2">
          Accès refusé
        </h2>
        <p className="text-zinc-400 font-sans">
          Vous n'avez pas la permission de gérer les utilisateurs.
        </p>
      </div>
    )
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Gestion des Utilisateurs
          </h1>
          <p className="text-zinc-400 font-sans mt-1">
            {visibleUsers.length} utilisateur{visibleUsers.length > 1 ? 's' : ''}
          </p>
        </div>
        {creatableRoles.length > 0 && (
          <Link
            href="/admin/users/new"
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-black hover:bg-zinc-200 text-sm font-semibold rounded-xl transition-colors min-h-[44px]"
          >
            <Plus className="w-4 h-4" />
            Ajouter un utilisateur
          </Link>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden"
      >
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/80">
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Nom
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Utilisateur
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Rôle
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Créé le
                </th>
                <th className="text-right text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {visibleUsers.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-900/40 transition-colors text-zinc-200">
                  <td className="px-6 py-4 text-sm font-medium text-white">
                    {user.full_name ?? user.email}
                    {user.id === currentUser?.id && (
                      <span className="ml-2 text-xs text-emerald-400">(vous)</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-zinc-300">
                    {user.email}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${ROLE_STYLES[normalizeDisplayRole(user.role)]}`}
                    >
                      {ROLE_LABELS[normalizeDisplayRole(user.role)] ?? user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400">
                    {new Date(user.created_at ?? '').toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {canEdit(user) && (
                        <Link
                          href={`/admin/users/${user.id}/edit`}
                          className="p-2 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                          aria-label="Modifier"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                      )}
                      {canDelete(user) && (
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                          aria-label="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="md:hidden divide-y divide-zinc-800/50">
          {visibleUsers.map((user) => (
            <div key={user.id} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm font-medium text-white">
                    {user.full_name ?? user.email}
                    {user.id === currentUser?.id && (
                      <span className="ml-2 text-xs text-emerald-400">(vous)</span>
                    )}
                  </p>
                  <p className="text-xs font-mono text-zinc-400">{user.email}</p>
                </div>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${ROLE_STYLES[normalizeDisplayRole(user.role)]}`}
                >
                  {ROLE_LABELS[normalizeDisplayRole(user.role)] ?? user.role}
                </span>
              </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    {new Date(user.created_at ?? '').toLocaleDateString('fr-FR')}
                  </span>
                  <div className="flex items-center gap-2">
                    {canEdit(user) && (
                      <Link
                        href={`/admin/users/${user.id}/edit`}
                        className="p-2 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                    )}
                    {canDelete(user) && (
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
            </div>
          ))}
        </div>

        {visibleUsers.length === 0 && (
          <div className="p-12 text-center">
            <Users className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-400 font-sans">Aucun utilisateur.</p>
          </div>
        )}
      </motion.div>

    </div>
  )
}