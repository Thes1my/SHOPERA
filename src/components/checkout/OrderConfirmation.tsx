'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/ui/Button'

interface OrderConfirmationProps {
  orderNumber: string
}

export default function OrderConfirmation({ orderNumber }: OrderConfirmationProps) {
  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full mx-auto text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="w-20 h-20 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-10 h-10 text-sage-400" />
        </motion.div>

        <h1 className="text-3xl font-display font-bold text-white mb-3">
          Commande confirmée !
        </h1>
        <p className="text-gray-400 font-sans mb-2">
          Merci pour votre achat. Votre commande a été enregistrée avec succès.
        </p>
        <p className="text-sm text-gray-500 font-sans mb-8">
          Numéro de commande : <span className="text-sage-400 font-mono">{orderNumber}</span>
        </p>

        <div className="glass-card p-6 mb-8 text-left">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3 font-sans">
            Prochaines étapes
          </h3>
          <ul className="space-y-2 text-sm text-gray-400 font-sans">
            <li>• Vous recevrez un appel de confirmation sous peu.</li>
            <li>• Préparez le montant exact en espèces.</li>
            <li>• Livraison estimée : 2-3 jours ouvrables.</li>
          </ul>
        </div>

        <Link href="/">
          <Button size="lg" className="w-full">
            Retour à la boutique
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}