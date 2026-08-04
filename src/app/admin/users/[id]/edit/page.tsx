'use client'

import { useState, use } from 'react'
import { ArrowLeft, User, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth, type AdminRole } from '@/context/AuthContext'

const ROLE_LABELS: Record<AdminRole, string> = {
  superadmin: 'Super Admin',
  admin: 'Admin',
  commercial: 'Commercial',
}

export default function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const userId = resolvedParams.id
  const router = useRouter()
  const { currentUser, users, updateUser } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const targetUser = users.find((u) => u.id === userId)

  const [formData, setFormData] = useState({
    name: targetUser?.name || '',
    username: targetUser?.username || '',
    password: targetUser?.password || '',
    role: (targetUser?.role || 'commercial') as AdminRole,
  })

  const myRole = currentUser?.role

  if (myRole === 'commercial') {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-xl font-bold text-white mb-2">Accès refusé</h2>
        <p className="text-zinc-400">Vous n'avez pas la permission de modifier des utilisateurs.</p>
      </div>
    )
  }

  if (!targetUser) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-xl font-bold text-white mb-2">Utilisateur introuvable</h2>
        <Link href="/admin/users" className="text-emerald-400 hover:text-emerald-300">
          Retour aux utilisateurs
        </Link>
      </div>
    )
  }

  const canEdit =
    (myRole === 'superadmin' && (targetUser.role !== 'superadmin' || targetUser.id === currentUser?.id)) ||
    (myRole === 'admin' && targetUser.role === 'commercial')

  if (!canEdit) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-xl font-bold text-white mb-2">Accès refusé</h2>
        <p className="text-zinc-400">Vous ne pouvez pas modifier cet utilisateur.</p>
      </div>
    )
  }

  const editableRoles: AdminRole[] =
    myRole === 'superadmin'
      ? targetUser.role === 'superadmin'
        ? ['superadmin']
        : ['admin', 'commercial']
      : ['commercial']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.name || !formData.username || !formData.password) {
      setError('Tous les champs sont obligatoires.')
      return
    }

    updateUser(userId, {
      name: formData.name,
      username: formData.username,
      password: formData.password,
      role: formData.role,
    })

    router.push('/admin/users')
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/admin/users"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux utilisateurs
          </Link>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mt-4">
            Modifier l'utilisateur
          </h1>
          <p className="text-zinc-400 font-sans mt-1">
            {targetUser.name} ({targetUser.username})
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Nom complet
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: Ahmed Benali"
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Nom d'utilisateur
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="Ex: ahmed_b"
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Mot de passe
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Rôle
            </label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value as AdminRole })}
              className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm appearance-none cursor-pointer"
            >
              {editableRoles.map((role) => (
                <option key={role} value={role}>
                  {ROLE_LABELS[role]}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-sm text-red-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-zinc-800">
            <Link
              href="/admin/users"
              className="flex-1 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-sm font-medium rounded-xl transition-colors min-h-[44px] text-center flex items-center justify-center"
            >
              Annuler
            </Link>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-xl transition-colors min-h-[44px]"
            >
              Enregistrer les modifications
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}