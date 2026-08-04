'use client'

import { motion } from 'framer-motion'
import { Truck, Shield, Headphones } from 'lucide-react'

export default function AboutPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.h1
            variants={fadeIn}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-6"
          >
            À Propos de SHOPERA
          </motion.h1>
          <motion.p
            variants={fadeIn}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Votre destination premium pour des produits tech et lifestyle d'exception.
            Nous sélectionnons avec soin chaque article pour vous garantir qualité et satisfaction.
          </motion.p>
        </motion.div>

        {/* Brand Story */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Notre Histoire
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                SHOPERA est né d'une passion pour l'excellence et le design minimaliste.
                Notre mission est de rendre accessible des produits premium qui allient innovation,
                esthétique et fonctionnalité.
              </p>
              <p>
                Chaque produit que nous proposons est soigneusement sélectionné pour répondre
                à nos standards élevés de qualité. Nous croyons que chaque détail compte,
                c'est pourquoi nous travaillons exclusivement avec des marques et des artisans
                qui partagent nos valeurs.
              </p>
              <p>
                Depuis notre création, nous nous engageons à offrir une expérience d'achat
                exceptionnelle, de la navigation sur notre site jusqu'à la livraison de votre commande.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Values */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white text-center mb-12">
            Nos Engagements
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Quality */}
            <motion.div
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center"
            >
              <div className="w-16 h-16 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-sage-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                Qualité Premium
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Nous sélectionnons uniquement des produits de haute qualité,
                rigoureusement testés et certifiés pour votre satisfaction.
              </p>
            </motion.div>

            {/* Fast Delivery */}
            <motion.div
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center"
            >
              <div className="w-16 h-16 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-8 h-8 text-sage-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                Livraison Rapide
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Livraison dans les 58 wilayas d'Algérie. Suivi en temps réel
                et livraison sécurisée à votre porte.
              </p>
            </motion.div>

            {/* Customer Service */}
            <motion.div
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center"
            >
              <div className="w-16 h-16 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Headphones className="w-8 h-8 text-sage-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                Service Client
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Une équipe dédiée à votre écoute 7j/7 pour répondre à toutes
                vos questions et vous accompagner.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Trust Badges */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white text-center mb-12">
            Pourquoi Nous Choisir
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-sage-500/20 to-sage-600/10 backdrop-blur-sm rounded-xl p-6 border border-sage-500/30"
            >
              <div className="flex items-center gap-4 mb-3">
                <Truck className="w-6 h-6 text-sage-400" />
                <h3 className="text-lg font-semibold text-white">
                  Livraison 58 Wilayas
                </h3>
              </div>
              <p className="text-gray-300 text-sm">
                Couverture nationale complète avec livraison à domicile
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-sage-500/20 to-sage-600/10 backdrop-blur-sm rounded-xl p-6 border border-sage-500/30"
            >
              <div className="flex items-center gap-4 mb-3">
                <Shield className="w-6 h-6 text-sage-400" />
                <h3 className="text-lg font-semibold text-white">
                  Paiement Sécurisé
                </h3>
              </div>
              <p className="text-gray-300 text-sm">
                Payez à la livraison, en toute sécurité et sans risque
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-sage-500/20 to-sage-600/10 backdrop-blur-sm rounded-xl p-6 border border-sage-500/30"
            >
              <div className="flex items-center gap-4 mb-3">
                <Headphones className="w-6 h-6 text-sage-400" />
                <h3 className="text-lg font-semibold text-white">
                  Support Réactif
                </h3>
              </div>
              <p className="text-gray-300 text-sm">
                Assistance client disponible et réactive à tout moment
              </p>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}