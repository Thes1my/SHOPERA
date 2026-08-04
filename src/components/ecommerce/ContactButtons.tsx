'use client'

import { MessageCircle, Phone } from 'lucide-react'

// Numéro de téléphone du service client (format international sans le +)
const PHONE_NUMBER = '213555000000'
const DISPLAY_PHONE = '05 55 00 00 00'

interface ContactButtonsProps {
  productName?: string
  className?: string
}

export default function ContactButtons({ productName, className = '' }: ContactButtonsProps) {
  const whatsappMessage = productName
    ? `Bonjour, je souhaite des informations sur le produit : ${productName}`
    : 'Bonjour, je souhaite des informations sur un produit'

  const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      {/* Bouton WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] text-white rounded-xl font-medium hover:bg-[#1ebe5d] transition-colors min-h-[48px] font-sans text-sm"
        aria-label="Contacter via WhatsApp"
      >
        <MessageCircle className="w-5 h-5 flex-shrink-0" />
        WhatsApp
      </a>

      {/* Bouton Appel */}
      <a
        href={`tel:+${PHONE_NUMBER}`}
        className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-sage-500/10 border border-sage-500/30 text-sage-400 rounded-xl font-medium hover:bg-sage-500/20 transition-colors min-h-[48px] font-sans text-sm"
        aria-label={`Appeler le ${DISPLAY_PHONE}`}
      >
        <Phone className="w-5 h-5 flex-shrink-0" />
        Appeler
      </a>
    </div>
  )
}
