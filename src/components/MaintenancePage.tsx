'use client'

import { motion } from 'framer-motion'
import { Wrench } from 'lucide-react'
import Link from 'next/link'

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-4 relative">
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
          🛠️ Boutique en Maintenance
        </h1>

        <p className="text-zinc-400 font-sans mb-2">
          Le site est temporairement indisponible pour une mise à jour.
        </p>
        <p className="text-sm text-zinc-500 font-sans">
          Merci de votre patience — nous reviendrons très bientôt.
        </p>
      </motion.div>

      <Link
        href="/admin/login"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-zinc-300 text-xs font-sans transition-colors"
      >
        Accès Admin
      </Link>
    </div>
  )
}
