'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import Link from 'next/link'

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeFromCart, totalPrice } =
    useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Drawer - full width on mobile, max-w-md on desktop */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:max-w-md bg-neutral-950 border-l border-white/10 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-sage-400" />
                <h2 className="text-lg font-display font-semibold text-white">Panier</h2>
                <span className="text-sm text-gray-400 font-sans">
                  ({items.length} article{items.length > 1 ? 's' : ''})
                </span>
              </div>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Fermer le panier"
              >
                <X className="w-5 h-5 text-gray-300" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <ShoppingBag className="w-16 h-16 mb-4 text-gray-600" />
                  <p className="font-sans">Votre panier est vide</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="flex gap-3 sm:gap-4 bg-white/[0.03] border border-white/[0.06] rounded-xl p-3"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={80}
                      height={80}
                      className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-medium text-white text-sm truncate">
                        {item.product.name}
                      </h3>
                      {/* Variant display */}
                      {(item.selectedColor || item.selectedSize) && (
                        <div className="flex items-center gap-2 mt-1">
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
                      <p className="text-sm text-gray-400 mt-1 font-sans">
                        {item.product.price.toLocaleString('fr-DZ')} DA
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
                          aria-label="Diminuer la quantité"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium text-white font-sans">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
                          aria-label="Augmenter la quantité"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-gray-500 hover:text-red-400 min-w-[44px] min-h-[44px] flex items-center justify-center"
                        aria-label="Retirer du panier"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <p className="font-display font-semibold text-white text-sm sm:text-base">
                        {(item.product.price * item.quantity).toLocaleString('fr-DZ')} DA
                      </p>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/10 p-4 sm:p-6 space-y-4">
                <div className="flex justify-between text-base sm:text-lg">
                  <span className="font-sans text-gray-300">Sous-total</span>
                  <span className="font-display font-bold text-white">
                    {totalPrice.toLocaleString('fr-DZ')} DA
                  </span>
                </div>
                <Link href="/checkout">
                  <Button className="w-full" size="lg" onClick={closeCart}>
                    Passer la commande
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}