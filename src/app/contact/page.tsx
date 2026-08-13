'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, Clock, Instagram, Facebook } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    subject: '',
    message: ''
  })
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => null)
        setErrorMessage(data?.error || 'Une erreur est survenue. Réessayez.')
        return
      }

      setSuccessMessage('Votre message a bien été envoyé ! Nous vous répondrons rapidement.')
      setFormData({ name: '', contact: '', subject: '', message: '' })
    } catch {
      setErrorMessage('Erreur réseau. Réessayez.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
            Contactez-Nous
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Une question ? Notre équipe est à votre disposition pour vous accompagner.
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h2 className="text-2xl font-serif font-bold text-white mb-6">
                Envoyez-nous un message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors"
                    placeholder="Ex: Mohamed Amine"
                  />
                </div>

                <div>
                  <label htmlFor="contact" className="block text-sm font-medium text-gray-300 mb-2">
                    Téléphone ou Email
                  </label>
                  <input
                    type="text"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors"
                    placeholder="+213 556 78 31 65 ou email@exemple.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Sujet
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors"
                    placeholder="Question sur un produit"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors resize-none"
                    placeholder="Décrivez votre demande..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-sage-500 hover:bg-sage-600 text-white font-semibold py-4 rounded-lg transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                </motion.button>

                {successMessage ? (
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                    {successMessage}
                  </div>
                ) : null}

                {errorMessage ? (
                  <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {errorMessage}
                  </div>
                ) : null}
              </form>
            </div>
          </motion.div>

          {/* Right Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Phone */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-sage-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Téléphone</h3>
                  <a href="https://wa.me/213556783165" target="_blank" rel="noopener noreferrer" className="block text-gray-300 cursor-pointer hover:text-sage-400 hover:underline transition-colors">
                    +213 556 78 31 65 (WhatsApp)
                  </a>
                  <a href="tel:+213559903393" className="block text-gray-300 cursor-pointer hover:text-sage-400 hover:underline transition-colors">
                    +213 559 90 33 93
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-sage-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                  <a href="mailto:sofiougour2007@gmail.com" className="block text-gray-300 cursor-pointer hover:text-sage-400 hover:underline transition-colors">
                    sofiougour2007@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-sage-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Horaires d'ouverture</h3>
                  <p className="text-gray-300">Lundi - Vendredi : 9h00 - 18h00</p>
                  <p className="text-gray-300">Samedi : 9h00 - 14h00</p>
                  <p className="text-gray-300">Dimanche : Fermé</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">Suivez-nous</h3>
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://instagram.com/shopera"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center hover:bg-sage-500/30 transition-colors"
                >
                  <Instagram className="w-6 h-6 text-sage-400" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://facebook.com/shopera"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center hover:bg-sage-500/30 transition-colors"
                >
                  <Facebook className="w-6 h-6 text-sage-400" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}