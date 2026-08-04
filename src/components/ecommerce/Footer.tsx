'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Truck } from 'lucide-react'

export default function Footer() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  return (
    <footer className="bg-black/20 backdrop-blur-sm border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="text-xl font-bold tracking-tight text-white font-display">
              SHOPERA
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center gap-8">
            <Link
              href="/shop"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans"
            >
              Boutique
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans"
            >
              À propos
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans"
            >
              Contact
            </Link>
          </nav>

          {/* Delivery Info */}
          <div className="flex items-center gap-2 text-gray-300">
            <Truck className="w-4 h-4 text-sage-400" />
            <span className="text-sm">
              Livraison 58 Wilayas - Paiement Cash à la réception
            </span>
          </div>
        </motion.div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} SHOPERA. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}