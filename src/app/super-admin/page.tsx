'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ShieldAlert, Wrench, Loader2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function SuperAdminPage() {
  const { currentUser, isAuthenticated } = useAuth()
  const [isMaintenance, setIsMaintenance] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState('')

  const isSuperAdmin = currentUser?.role === 'super_admin'

  useEffect(() => {
    let mounted = true

    async function loadStatus() {
      try {
        const response = await fetch('/api/super-admin/maintenance')
        if (!response.ok) return
        const data = await response.json()
        if (mounted) setIsMaintenance(Boolean(data.is_maintenance))
      } catch {
        // ignore
      } finally {
        if (mounted) setIsLoading(false)
      }
    }

    void loadStatus()

    return () => {
      mounted = false
    }
  }, [])

  if (!isAuthenticated || !isSuperAdmin) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
        <ShieldAlert className="w-16 h-16 text-zinc-700 mb-4" />
        <h1 className="text-2xl font-display font-bold text-white mb-2">
          Accès réservé
        </h1>
        <p className="text-zinc-400 font-sans">
          Cette page est réservée au Super Admin.
        </p>
      </div>
    )
  }

  const handleToggle = async () => {
    if (isUpdating) return
    setIsUpdating(true)
    setError('')

    try {
      const response = await fetch('/api/super-admin/maintenance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_maintenance: !isMaintenance }),
      })
      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Impossible de modifier le mode maintenance.')
        return
      }

      setIsMaintenance(Boolean(data.is_maintenance))
    } catch {
      setError('Erreur réseau. Réessayez.')
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mx-auto"
      >
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-amber-500/20 rounded-xl">
              <Wrench className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-lg font-display font-semibold text-white">
                🛠️ Mode Maintenance
              </h2>
              <p className="text-sm text-zinc-400">Interrupteur ON/OFF de la boutique</p>
            </div>
          </div>

          <p className="text-sm text-zinc-400 mb-6">
            Activer pour fermer temporairement l&apos;accès à la boutique pour les clients.
          </p>

          <button
            type="button"
            onClick={handleToggle}
            disabled={isUpdating || isLoading}
            className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium text-sm transition min-h-[48px] ${
              isMaintenance
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            } disabled:opacity-60 disabled:cursor-not-allowed`}
          >
            {isUpdating && <Loader2 className="w-4 h-4 animate-spin" />}
            {isMaintenance ? '⚠️ Site en Maintenance' : '✅ Site en Ligne'}
          </button>

          {error && (
            <p className="text-sm text-red-400 mt-4 text-center">{error}</p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
