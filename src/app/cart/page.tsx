'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Votre panier est vide
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-md mx-auto">
              Découvrez notre collection et trouvez des produits qui vous correspondent.
            </p>
            <Link href="/shop">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-sage-500 hover:bg-sage-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors duration-300"
              >
                Découvrir la boutique
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
            Mon Panier
          </h1>
          <p className="text-xl text-gray-300">
            {items.length} {items.length === 1 ? 'article' : 'articles'} dans votre panier
          </p>
        </motion.div>

        {/* Cart Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items - Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
                >
                  <div className="flex gap-6">
                    {/* Product Image */}
                    <div className="relative w-24 h-24 md:w-32 md:h-32 bg-white/10 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="(max-width: 768px) 96px, 128px"
                        className="object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1 line-clamp-1">
                            {item.product.name}
                          </h3>
                          {/* Variant display */}
                          {(item.selectedColor || item.selectedSize) && (
                            <div className="flex items-center gap-2 mb-1">
                              {item.selectedColor && (
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className="w-3 h-3 rounded-full border border-white/20"
                                    style={{ backgroundColor: item.selectedColor }}
                                  />
                                  <span className="text-xs text-gray-400 font-sans">
                                    {item.selectedColorName || 'Couleur'}
                                  </span>
                                </div>
                              )}
                              {item.selectedSize && (
                                <span className="text-xs text-gray-400 font-sans">
                                  • Taille: {item.selectedSize}
                                </span>
                              )}
                            </div>
                          )}
                          <p className="text-sage-400 font-medium">
                            {item.product.price.toLocaleString('fr-DZ')} DA
                          </p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-2 hover:bg-red-500/20 rounded-lg transition-colors flex-shrink-0"
                        >
                          <Trash2 className="w-5 h-5 text-red-400" />
                        </motion.button>
                      </div>

                      {/* Quantity and Subtotal */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                          >
                            <Minus className="w-4 h-4 text-white" />
                          </motion.button>
                          <span className="text-white font-semibold w-8 text-center">
                            {item.quantity}
                          </span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                          >
                            <Plus className="w-4 h-4 text-white" />
                          </motion.button>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-400">Sous-total</p>
                          <p className="text-lg font-semibold text-white">
                            {(item.product.price * item.quantity).toLocaleString('fr-DZ')} DA
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Order Summary - Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 sticky top-24 space-y-6">
              <h2 className="text-2xl font-serif font-bold text-white">
                Résumé de la commande
              </h2>

              {/* Totals */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex justify-between text-gray-300">
                  <span>Sous-total</span>
                  <span className="font-medium">{totalPrice.toLocaleString('fr-DZ')} DA</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Livraison</span>
                  <span className="font-medium text-gray-400">Calculée au checkout</span>
                </div>
                <div className="flex justify-between text-white text-xl font-bold pt-3 border-t border-white/10">
                  <span>Total</span>
                  <span className="text-sage-400">
                    {totalPrice.toLocaleString('fr-DZ')} DA
                  </span>
                </div>
              </div>

              <Link href="/checkout">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-sage-500 hover:bg-sage-600 text-white font-semibold py-4 rounded-lg transition-colors duration-300"
                >
                  Passer la commande
                  <br />
                  <span className="text-sm opacity-90">(Paiement à la livraison)</span>
                </motion.button>
              </Link>

              <p className="text-xs text-gray-400 text-center">
                Paiement sécurisé à la réception de votre commande
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}