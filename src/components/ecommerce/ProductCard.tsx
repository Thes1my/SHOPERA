'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, X, Zap } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Product } from '@/types/product'
import { useCart } from '@/context/CartContext'
import { wilayas } from '@/data/wilayas'

const MAX_VISIBLE_COLORS = 4

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openCart } = useCart()
  const router = useRouter()
  const [showQuickView, setShowQuickView] = useState(false)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [selectedColorName, setSelectedColorName] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [showQuickCheckout, setShowQuickCheckout] = useState(false)
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: '',
    phone: '',
    wilaya: '',
    address: '',
  })

  const uniqueColors: [string, string][] = Array.from(new Map(
    (product.variants || [])
      .filter((v) => v.colorHex && v.color)
      .map((v) => [v.colorHex as string, v.color as string])
  ).entries())

  const uniqueSizes: string[] = Array.from(new Set(
    (product.variants || [])
      .filter((v) => v.size)
      .map((v) => v.size as string)
  ))

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setShowQuickView(true)
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product, {
        selectedColor: selectedColor || undefined,
        selectedColorName: selectedColorName || undefined,
        selectedSize: selectedSize || undefined,
      })
    }
    setShowQuickView(false)
    openCart()
  }

  const handleBuyNow = () => {
    setShowQuickCheckout(true)
  }

  const handleQuickCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product, {
        selectedColor: selectedColor || undefined,
        selectedColorName: selectedColorName || undefined,
        selectedSize: selectedSize || undefined,
      })
    }
    setShowQuickView(false)
    setShowQuickCheckout(false)
    router.push('/checkout')
  }

  return (
    <>
      <Link href={`/product/${product.id}`} className="block">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="group bg-zinc-900/50 border border-zinc-800/60 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all duration-300 cursor-pointer h-full"
        >
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Quick Add Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleQuickAdd}
                className="w-full bg-white text-black rounded-none md:rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-widest hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                Achat Rapide
              </motion.button>
            </motion.div>
          </div>

          {/* Info */}
          <div className="p-5">
            <span className="text-[11px] text-zinc-500 font-semibold uppercase tracking-widest">
              {product.category}
            </span>
            <h3 className="font-semibold text-zinc-100 text-lg mt-1 mb-2 line-clamp-1">
              {product.name}
            </h3>
            <p className="text-sm text-zinc-400 mb-4 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
            {product.variants && product.variants.length > 0 && (() => {
              const uniqueColors = Array.from(new Set(product.variants.map((v) => v.colorHex).filter(Boolean)))
              return (
                <div className="flex items-center gap-1.5 mb-4">
                  {uniqueColors.slice(0, MAX_VISIBLE_COLORS).map((hex) => (
                    <span
                      key={hex}
                      className="w-4 h-4 rounded-full border border-zinc-700"
                      style={{ backgroundColor: hex }}
                      title={product.variants?.find((v) => v.colorHex === hex)?.color}
                    />
                  ))}
                  {uniqueColors.length > MAX_VISIBLE_COLORS && (
                    <span className="text-[10px] text-zinc-500 font-medium ml-1">
                      +{uniqueColors.length - MAX_VISIBLE_COLORS}
                    </span>
                  )}
                </div>
              )
            })()}
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-white">
                {product.price.toLocaleString('fr-DZ')} DA
              </span>
            </div>
          </div>
        </motion.div>
      </Link>

      {/* Quick View Modal */}
      <AnimatePresence>
        {showQuickView && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQuickView(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-50 max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-zinc-800 sticky top-0 bg-zinc-900 z-10">
                <h2 className="text-lg font-display font-bold text-white truncate">
                  {product.name}
                </h2>
                <button
                  onClick={() => setShowQuickView(false)}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5 space-y-5">
                {/* Product Info */}
                <div className="flex gap-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={96}
                    height={96}
                    className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] text-zinc-500 font-semibold uppercase tracking-widest">
                      {product.category}
                    </span>
                    <p className="text-sm text-zinc-400 mt-1 line-clamp-2">
                      {product.description}
                    </p>
                    <p className="text-xl font-bold text-white mt-2">
                      {product.price.toLocaleString('fr-DZ')} DA
                    </p>
                  </div>
                </div>

                {/* Color Selector */}
                {uniqueColors.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Couleur
                    </label>
                    <div className="flex flex-wrap items-center gap-2">
                      {uniqueColors.map(([hex, name]) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => {
                            setSelectedColor(hex)
                            setSelectedColorName(name)
                          }}
                          className={`w-9 h-9 rounded-lg border-2 transition-all ${
                            selectedColor === hex
                              ? 'ring-2 ring-white scale-110 border-white'
                              : 'border-zinc-700 hover:border-zinc-500'
                          }`}
                          style={{ backgroundColor: hex }}
                          title={name}
                        />
                      ))}
                    </div>
                    {selectedColor && (
                      <p className="text-xs text-zinc-400 mt-1.5">
                        {selectedColorName}
                      </p>
                    )}
                  </div>
                )}

                {/* Size Selector */}
                {uniqueSizes.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Taille
                    </label>
                    <div className="flex flex-wrap items-center gap-2">
                      {uniqueSizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-3 py-1.5 rounded-lg border-2 transition-all min-w-[44px] ${
                            selectedSize === size
                              ? 'ring-2 ring-white scale-105 border-white bg-white/10'
                              : 'border-zinc-700 hover:border-zinc-500 bg-white/5'
                          }`}
                        >
                          <span className="text-sm font-medium text-white">{size}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Quantité
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg border border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700 transition-colors flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-lg font-bold text-white w-10 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-lg border border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700 transition-colors flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white text-black rounded-none md:rounded-sm text-sm font-semibold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Ajouter au panier
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-black text-white border border-zinc-700 rounded-none md:rounded-sm text-sm font-semibold uppercase tracking-widest hover:bg-zinc-800 transition-colors"
                  >
                    <Zap className="w-4 h-4" />
                    Acheter maintenant
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Quick Checkout Modal */}
      <AnimatePresence>
        {showQuickCheckout && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQuickCheckout(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-[60] p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-display font-bold text-white">
                  Commande Rapide
                </h2>
                <button
                  onClick={() => setShowQuickCheckout(false)}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleQuickCheckoutSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.fullName}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={checkoutForm.phone}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                    placeholder="0555 000 000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Wilaya *
                  </label>
                  <select
                    required
                    value={checkoutForm.wilaya}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, wilaya: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm appearance-none cursor-pointer"
                  >
                    <option value="">Sélectionner une wilaya</option>
                    {wilayas.map((wilaya) => (
                      <option key={wilaya.code} value={wilaya.name}>
                        {wilaya.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Adresse de livraison *
                  </label>
                  <textarea
                    required
                    value={checkoutForm.address}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm resize-none"
                    placeholder="Adresse complète..."
                  />
                </div>

                <div className="pt-4 border-t border-zinc-800">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-zinc-400">Total</span>
                    <span className="text-lg font-display font-bold text-white">
                      {(product.price * quantity).toLocaleString('fr-DZ')} DA
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-white text-black rounded-none md:rounded-sm text-sm font-semibold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
                  >
                    Confirmer la commande - Paiement à la livraison
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}