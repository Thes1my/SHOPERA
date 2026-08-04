'use client'

import { Package, Truck, Phone } from 'lucide-react'

export default function TrustBar() {
  return (
    <div className="bg-zinc-900/80 border-y border-zinc-800 px-4 md:px-6 py-5 md:py-6 mb-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-8 text-center sm:text-left">
        {/* Inspection du colis */}
        <div className="flex items-center justify-center sm:justify-start gap-4">
          <Package className="w-5 h-5 text-zinc-400 flex-shrink-0 stroke-[1.2]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-200">
              Inspection du colis autorisée
            </p>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Vérifiez votre commande avant de payer
            </p>
          </div>
        </div>

        {/* Livraison 58 Wilayas */}
        <div className="flex items-center justify-center sm:justify-start gap-4">
          <Truck className="w-5 h-5 text-zinc-400 flex-shrink-0 stroke-[1.2]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-200">
              Livraison dans les 58 Wilayas
            </p>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Partout en Algérie
            </p>
          </div>
        </div>

        {/* Service client */}
        <div className="flex items-center justify-center sm:justify-start gap-4">
          <Phone className="w-5 h-5 text-zinc-400 flex-shrink-0 stroke-[1.2]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-200">
              Service client réactif
            </p>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Confirmation par appel sous 24h
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
