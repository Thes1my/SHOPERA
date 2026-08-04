'use client'

import { motion } from 'framer-motion'
import { Wrench, Lock } from 'lucide-react'
import Link from 'next/link'

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full mx-auto text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Wrench className="w-10 h-10 text-amber-400" />
        </motion.div>

        <h1 className="text-3xl font-display font-bold text-white mb-3">
          Site en maintenance
        </h1>
        <p className="text-gray-400 font-sans mb-2">
          Nous effectuons actuellement des travaux de maintenance pour améliorer votre expérience.
        </p>
        <p className="text-sm text-gray-500 font-sans mb-8">
          Le site sera de nouveau accessible très bientôt. Merci de votre patience.
        </p>

        <div className="glass-card p-6 mb-8 text-left">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3 font-sans">
            Informations
          </h3>
          <ul className="space-y-2 text-sm text-gray-400 font-sans">
            <li>• La boutique est temporairement indisponible.</li>
            <li>• Les commandes en cours ne sont pas affectées.</li>
            <li>• L'espace admin reste accessible.</li>
          </ul>
        </div>

        <Link
          href="/admin/login"
          className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-xl transition-colors border border-zinc-700"
        >
          <Lock className="w-4 h-4" />
          Accès Admin
        </Link>
      </motion.div>
    </div>
  )
}