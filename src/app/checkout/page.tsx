'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle,
  Truck,
  Home,
  MapPin,
  Package,
  ShieldCheck,
  Phone,
  User,
  Banknote,
  Eye,
  MessageCircle,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import { wilayas, getWilayaByCode } from '@/data/wilayas'
import { COMMUNES_BY_WILAYA } from '@/data/communes'
import OrderConfirmation from '@/components/checkout/OrderConfirmation'

// ---------- Helpers ----------

// Valide un numéro de téléphone algérien (05/06/07 + 8 chiffres)
function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s-]/g, '')
  return /^0[5-7]\d{8}$/.test(cleaned)
}

// Formate le téléphone pendant la saisie (XX XX XX XX XX)
function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 10)
  if (digits.length <= 2) return digits
  if (digits.length <= 4) return `${digits.slice(0, 2)} ${digits.slice(2)}`
  if (digits.length <= 6) return `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4)}`
  if (digits.length <= 8) return `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 6)} ${digits.slice(6)}`
  return `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)} ${digits.slice(8)}`
}

// ---------- Composant principal ----------

export default function CheckoutPage() {
  const router = useRouter()
  const [isMounted, setIsMounted] = useState(false)
  const {
    items,
    totalPrice,
    clearCart,
    selectedWilayaCode,
    deliveryType,
    setSelectedWilaya,
    setDeliveryType,
    shippingFee,
  } = useCart()

  const [step, setStep] = useState<'form' | 'confirmation'>('form')
  const [orderNumber, setOrderNumber] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [serverError, setServerError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [customCommune, setCustomCommune] = useState('')
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    wilayaCode: '',
    commune: '',
    address: '',
  })

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Wilayas triées par code
  const sortedWilayas = useMemo(() => [...wilayas].sort((a, b) => a.code - b.code), [])

  const subtotal = totalPrice
  const selectedWilaya = selectedWilayaCode ? getWilayaByCode(selectedWilayaCode) : null

  // Extraire le code wilaya à 2 chiffres
  const wilayaCode = formData.wilayaCode
    ? formData.wilayaCode.split(' ')[0].padStart(2, '0')
    : ''
  const availableCommunes = wilayaCode ? COMMUNES_BY_WILAYA[wilayaCode] || [] : []

  const deliveryFee = shippingFee
  const total = subtotal + deliveryFee

  // Options de livraison avec frais
  const deliveryOptions = selectedWilaya
    ? [
        {
          value: 'home' as const,
          label: 'À Domicile',
          description: 'Livraison à votre adresse',
          fee: selectedWilaya.homeFee,
          icon: Home,
        },
        {
          value: 'desk' as const,
          label: 'Stop Desk',
          description: 'Récupération au bureau de livraison',
          fee: selectedWilaya.deskFee,
          icon: MapPin,
        },
      ]
    : []

  if (!isMounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-9 h-9 border-2 border-zinc-700 border-t-sage-400 rounded-full animate-spin" />
          <span className="text-xs text-zinc-400 font-sans">Chargement…</span>
        </div>
      </div>
    )
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value)
    setFormData({ ...formData, phone: formatted })
    if (formatted.replace(/\s/g, '').length >= 10) {
      setPhoneError(validatePhone(formatted) ? '' : 'Le numéro doit commencer par 05, 06 ou 07')
    } else {
      setPhoneError('')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation du téléphone
    if (!validatePhone(formData.phone)) {
      setPhoneError('Numéro de téléphone invalide (format: 05/06/07 XX XX XX XX)')
      return
    }

    // Si mode home avec commune personnalisée
    const commune =
      deliveryType === 'desk'
        ? 'Bureau principal'
        : deliveryType === 'home' && formData.commune === 'OTHER'
        ? customCommune
        : formData.commune

    setPhoneError('')
    setServerError('')
    setIsSubmitting(true)

    const orderPayload = {
      client_full_name: formData.fullName,
      client_phone: formData.phone,
      wilaya: selectedWilaya?.name || '',
      commune,
      delivery_type: deliveryType,
      address: formData.address,
      subtotal,
      shipping_fee: deliveryFee,
      total,
      items: items.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        quantity: item.quantity,
        unit_price: item.product.price,
        total_price: item.product.price * item.quantity,
        selected_color: item.selectedColorName || item.selectedColor || null,
        selected_size: item.selectedSize || null,
      })),
    }

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      })

      const data = await response.json()
      if (!response.ok) {
        // Rupture de stock ou erreur serveur : message clair renvoyé par l'API
        setServerError(
          data?.error ||
            'Nous n’avons pas pu enregistrer votre commande. Veuillez réessayer dans quelques instants ou commander via WhatsApp.'
        )
        return
      }

      const newOrderNumber = data.orderId || data.id || ''
      // Vide le panier et redirige vers la page de confirmation
      clearCart()
      router.push(`/checkout/success?order=${encodeURIComponent(newOrderNumber)}`)
    } catch (error) {
      setServerError(
        'Une erreur est survenue lors de la connexion. Veuillez vérifier votre connexion internet et réessayer.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (step === 'confirmation') {
    return <OrderConfirmation orderNumber={orderNumber} />
  }

  const handleWhatsAppOrder = async () => {
    if (!selectedWilaya || items.length === 0) return

    const waNumber = '213556783165' // Numéro WhatsApp de la boutique
    const deliveryLabel = deliveryType === 'home' ? 'À Domicile' : 'Stop Desk'

    let message = 'Bonjour Shopera, je souhaite passer la commande suivante :\n\n'
    message += '🛒 *Produits :*\n'
    items.forEach((item) => {
      message += `- ${item.product.name} x ${item.quantity} (${item.product.price.toLocaleString('fr-DZ')} DA)\n`
    })
    message += `\n🚚 *Mode de livraison :* ${deliveryLabel}\n`
    message += `💰 *Total à payer :* ${total.toLocaleString('fr-DZ')} DA\n`
    message += `\n👤 *Coordonnées client :*\n`
    if (formData.fullName) message += `- Nom : ${formData.fullName}\n`
    if (formData.phone) message += `- Téléphone : ${formData.phone}\n`
    const location = [
      selectedWilaya.name,
      formData.commune !== 'OTHER' ? formData.commune : '',
      formData.address,
    ]
      .filter(Boolean)
      .join(', ')
    if (location) message += `- Wilaya/Adresse : ${location}\n`

    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`

    // Enregistre la commande dans Supabase (statut pending) avant d'ouvrir WhatsApp
    const orderPayload = {
      client_full_name: formData.fullName,
      client_phone: formData.phone,
      wilaya: selectedWilaya.name,
      commune:
        deliveryType === 'desk'
          ? 'Bureau principal'
          : deliveryType === 'home' && formData.commune === 'OTHER'
          ? customCommune
          : formData.commune,
      delivery_type: deliveryType,
      address: formData.address,
      subtotal,
      shipping_fee: deliveryFee,
      total,
      items: items.map((item) => ({
        product_id: item.product.id,
        quantity: item.quantity,
        unit_price: item.product.price,
        total_price: item.product.price * item.quantity,
        selected_color: item.selectedColorName || item.selectedColor || null,
        selected_size: item.selectedSize || null,
      })),
    }

    try {
      const response = await fetch('/api/orders/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      })

      if (!response.ok) {
        // Stock insuffisant ou erreur serveur : on bloque l'ouverture de WhatsApp
        const data = await response.json().catch(() => null)
        setServerError(
          data?.error ||
            'Nous n’avons pas pu enregistrer votre commande WhatsApp. Veuillez réessayer dans quelques instants.'
        )
        return
      }
    } catch {
      // Best-effort : on ouvre WhatsApp même si l'enregistrement échoue (erreur réseau)
    }

    window.open(url, '_blank')
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">
            Finaliser ma commande
          </h1>
          <p className="text-gray-400 font-sans">
            Livraison dans toute l'Algérie • Paiement à la livraison
          </p>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Colonne Gauche - Formulaire */}
            <div className="lg:col-span-2 space-y-6">
              {/* Section 1 : Informations client */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-sage-500/20 text-sage-400 flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <h2 className="text-xl font-display font-semibold text-white">
                    Informations client
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Nom complet */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2 font-sans">
                      Nom complet <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Ex: Ahmed Benali"
                        required
                        className="w-full pl-10 pr-4 py-3 bg-neutral-900 text-white border border-neutral-700 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors placeholder-gray-500 text-sm"
                      />
                    </div>
                  </div>

                  {/* Téléphone */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2 font-sans">
                      Numéro de téléphone <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder="05 55 12 34 56"
                        required
                        className={`w-full pl-10 pr-4 py-3 bg-neutral-900 text-white border rounded-xl focus:outline-none focus:ring-1 transition-colors placeholder-gray-500 text-sm ${
                          phoneError
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                            : 'border-neutral-700 focus:border-sage-500 focus:ring-sage-500'
                        }`}
                      />
                    </div>
                    {phoneError ? (
                      <p className="text-xs text-red-400 mt-1.5 font-sans">{phoneError}</p>
                    ) : (
                      <p className="text-xs text-gray-500 mt-1.5 font-sans">
                        Format : 05 / 06 / 07 suivi de 8 chiffres
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Section 2 : Livraison */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-sage-500/20 text-sage-400 flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <h2 className="text-xl font-display font-semibold text-white">
                    Adresse de livraison
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Wilaya */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2 font-sans">
                      Wilaya <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={formData.wilayaCode}
                      onChange={(e) => {
                        const code = parseInt(e.target.value)
                        setFormData({ ...formData, wilayaCode: e.target.value, commune: '' })
                        setSelectedWilaya(code || null)
                      }}
                      className="w-full px-4 py-3 bg-neutral-900 text-white border border-neutral-700 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors text-sm"
                      required
                    >
                      <option value="">Sélectionnez une Wilaya</option>
                      {sortedWilayas.map((wilaya) => (
                        <option
                          key={wilaya.code}
                          value={wilaya.code.toString()}
                          className="bg-neutral-900 text-white py-2"
                        >
                          {wilaya.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Commune */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2 font-sans">
                      Commune <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={formData.commune}
                      onChange={(e) => setFormData({ ...formData, commune: e.target.value })}
                      disabled={!wilayaCode || deliveryType === 'desk'}
                      className="w-full px-4 py-3 bg-neutral-900 text-white border border-neutral-700 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                      required
                    >
                      <option value="">
                        {deliveryType === 'desk'
                          ? 'Bureau principal'
                          : wilayaCode
                          ? 'Sélectionnez une commune'
                          : "Sélectionnez d'abord une Wilaya"}
                      </option>
                      {deliveryType === 'home' &&
                        availableCommunes.map((commune: string) => (
                          <option
                            key={commune}
                            value={commune}
                            className="bg-neutral-900 text-white py-2"
                          >
                            {commune}
                          </option>
                        ))}
                      {deliveryType === 'home' && (
                        <option value="OTHER" className="bg-neutral-900 text-white py-2">
                          ✍️ Autre commune / Saisie manuelle...
                        </option>
                      )}
                    </select>
                    {deliveryType === 'desk' && (
                      <p className="text-xs text-gray-400 mt-1.5 font-sans">
                        En Stop Desk, la récupération se fait au bureau principal de la wilaya.
                      </p>
                    )}

                    {/* Saisie manuelle pour autre commune */}
                    {deliveryType === 'home' && formData.commune === 'OTHER' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3"
                      >
                        <input
                          type="text"
                          value={customCommune}
                          onChange={(e) => setCustomCommune(e.target.value)}
                          placeholder="Saisissez le nom de votre commune / localité..."
                          required
                          className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors placeholder-gray-500 text-sm"
                        />
                      </motion.div>
                    )}
                  </div>

                  {/* Adresse (pour livraison à domicile) */}
                  {deliveryType === 'home' && (
                    <div className="md:col-span-2">
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                      >
                        <label className="block text-sm font-medium text-gray-300 mb-2 font-sans">
                          Adresse de livraison <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          placeholder="Ex: Cité 1000 logements, Bât B, App 12"
                          required
                          className="w-full px-4 py-3 bg-neutral-900 text-white border border-neutral-700 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors placeholder-gray-500 text-sm"
                        />
                      </motion.div>
                    </div>
                  )}
                </div>

                {/* Choix du type de livraison */}
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-300 mb-3 font-sans">
                    Mode de livraison <span className="text-red-400">*</span>
                  </label>

                  {!selectedWilaya ? (
                    <div className="p-4 bg-white/[0.02] border border-white/10 rounded-xl text-center">
                      <p className="text-sm text-gray-400 font-sans">
                        👆 Sélectionnez d'abord une Wilaya pour voir les options de livraison
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {deliveryOptions.map((option) => {
                        const Icon = option.icon
                        const isSelected = deliveryType === option.value
                        return (
                          <motion.button
                            key={option.value}
                            type="button"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setDeliveryType(option.value)}
                            className={`p-4 rounded-xl border transition-all duration-200 text-left ${
                              isSelected
                                ? 'border-sage-500 bg-sage-500/10'
                                : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Icon
                                  className={`w-5 h-5 ${isSelected ? 'text-sage-400' : 'text-gray-400'}`}
                                />
                                <span className="text-sm font-medium text-white font-sans">
                                  {option.label}
                                </span>
                              </div>
                              {isSelected && (
                                <CheckCircle className="w-4 h-4 text-sage-400" />
                              )}
                            </div>
                            <p className="text-xs text-gray-400 font-sans mb-2">
                              {option.description}
                            </p>
                            <p className={`text-lg font-bold ${isSelected ? 'text-sage-400' : 'text-white'}`}>
                              {option.fee.toLocaleString('fr-DZ')} DA
                            </p>
                          </motion.button>
                        )
                      })}
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Section 3 : Paiement */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-sage-500/20 text-sage-400 flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <h2 className="text-xl font-display font-semibold text-white">
                    Mode de paiement
                  </h2>
                </div>

                {/* COD - seule option */}
                <div className="p-5 rounded-xl border-2 border-sage-500/30 bg-sage-500/10">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-sage-500/20 rounded-xl flex-shrink-0">
                      <Banknote className="w-6 h-6 text-sage-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-semibold text-white font-sans">
                          Paiement en espèces à la livraison (COD)
                        </p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-sage-500/20 text-sage-400 font-medium border border-sage-500/30">
                          Par défaut
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 font-sans">
                        Payez en espèces (cash) directement au livreur ou au bureau de livraison
                        lors de la réception de votre commande.
                      </p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-sage-400 flex-shrink-0 mt-1" />
                  </div>
                </div>

                {/* Bloc de réassurance */}
                <div className="mt-4 p-4 bg-white/[0.02] border border-white/10 rounded-xl">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-sage-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-white font-sans mb-1">
                        Vérification du colis autorisée à la livraison
                      </p>
                      <p className="text-xs text-gray-400 font-sans">
                        Vous pouvez ouvrir et vérifier votre colis avant de payer. Si le produit
                        ne correspond pas ou est endommagé, vous pouvez refuser la livraison sans
                        frais.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Colonne Droite - Récapitulatif */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-6 md:p-8 sticky top-24"
              >
                <h2 className="text-xl font-display font-semibold text-white mb-6">
                  Récapitulatif
                </h2>

                {/* Articles */}
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-4">
                      Votre panier est vide
                    </p>
                  ) : (
                    items.map((item) => (
                      <div key={item.product.id} className="flex gap-3">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          width={64}
                          height={64}
                          className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-white truncate font-display">
                            {item.product.name}
                          </h4>
                          {/* Variant display */}
                          {(item.selectedColor || item.selectedSize) && (
                            <div className="flex items-center gap-2 mt-0.5">
                              {item.selectedColor && (
                                <div className="flex items-center gap-1">
                                  <span
                                    className="w-2.5 h-2.5 rounded-full border border-white/20"
                                    style={{ backgroundColor: item.selectedColor }}
                                  />
                                  <span className="text-xs text-gray-400 font-sans">
                                    {item.selectedColorName || 'Couleur'}
                                  </span>
                                </div>
                              )}
                              {item.selectedSize && (
                                <span className="text-xs text-gray-400 font-sans">
                                  • {item.selectedSize}
                                </span>
                              )}
                            </div>
                          )}
                          <p className="text-xs text-gray-400 font-sans">
                            Qté: {item.quantity}
                          </p>
                          <p className="text-sm text-sage-400 font-semibold">
                            {(item.product.price * item.quantity).toLocaleString('fr-DZ')} DA
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Totaux */}
                <div className="border-t border-white/10 pt-4 space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400 font-sans">Sous-total</span>
                    <span className="text-white font-sans">
                      {subtotal.toLocaleString('fr-DZ')} DA
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400 font-sans">
                      Livraison{' '}
                      {selectedWilaya && (
                        <span className="text-xs text-gray-500">
                          ({deliveryType === 'home' ? 'Domicile' : 'Stop Desk'})
                        </span>
                      )}
                    </span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={deliveryFee}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="text-white font-sans"
                      >
                        {selectedWilaya
                          ? `${deliveryFee.toLocaleString('fr-DZ')} DA`
                          : '—'}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <div className="flex justify-between text-lg font-semibold pt-2 border-t border-white/10">
                    <span className="text-white font-display">Total</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={total}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="text-sage-400 font-display"
                      >
                        {total.toLocaleString('fr-DZ')} DA
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Bloc de réassurance avant validation */}
                <div className="mb-4 p-4 bg-white/[0.03] border border-white/10 rounded-xl space-y-3">
                  <div className="flex items-start gap-2.5">
                    <span className="text-base flex-shrink-0">🤝</span>
                    <p className="text-xs text-gray-300 font-sans leading-relaxed">
                      <strong className="text-white">Paiement 100% à la livraison (COD)</strong> — Aucun paiement en avance
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-base flex-shrink-0">🔎</span>
                    <p className="text-xs text-gray-300 font-sans leading-relaxed">
                      <strong className="text-white">Inspectez votre produit</strong> à la réception devant le livreur
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-base flex-shrink-0">📞</span>
                    <p className="text-xs text-gray-300 font-sans leading-relaxed">
                      <strong className="text-white">Notre service client vous appellera</strong> pour confirmer la commande avant l'expédition
                    </p>
                  </div>
                </div>

                {/* Bouton WhatsApp */}
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  disabled={items.length === 0 || !selectedWilaya}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl transition-colors min-h-[48px] mb-3"
                >
                  <MessageCircle className="w-5 h-5" />
                  Commander via WhatsApp
                </button>

                {/* Bouton de confirmation */}
                <button
                  type="submit"
                  disabled={items.length === 0 || !selectedWilaya || isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-sage-500 hover:bg-sage-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl transition-colors min-h-[48px]"
                >
                  <Truck className="w-5 h-5" />
                  {isSubmitting ? 'Enregistrement...' : 'Confirmer ma commande'}
                </button>

                {serverError ? (
                  <div className="mt-3 p-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-sm text-amber-300">
                    {serverError}
                  </div>
                ) : null}

                {/* Réassurance footer */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-sans">
                    <Package className="w-3.5 h-3.5 text-sage-400" />
                    Livraison dans toute l'Algérie (58 wilayas)
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-sans">
                    <Eye className="w-3.5 h-3.5 text-sage-400" />
                    Vérification du colis avant paiement
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-sans">
                    <Banknote className="w-3.5 h-3.5 text-sage-400" />
                    Paiement en espèces à la livraison
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}