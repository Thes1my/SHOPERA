'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/utils';

// ===== Drawer du panier =====
// Panneau coulissant depuis la droite qui s'ouvre automatiquement lors de l'ajout d'un article.
export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* ===== Overlay sombre en arrière-plan ===== */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />

          {/* ===== Panneau coulissant ===== */}
          <motion.div
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col glass border-l border-border/40"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* ===== En-tête du drawer ===== */}
            <div className="flex items-center justify-between border-b border-border/40 p-5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">
                  Panier
                </h2>
                {totalItems > 0 && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full glass-light hover:scale-110 transition-transform"
                aria-label="Fermer le panier"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* ===== Liste des articles ===== */}
            <div className="custom-scrollbar flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                    <ShoppingBag className="h-10 w-10 text-muted-foreground" />
                  </div>
                  <p className="text-lg font-medium text-foreground">
                    Votre panier est vide
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Ajoutez des produits pour les voir ici.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        className="flex gap-3 rounded-xl glass-light p-3"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {/* Image miniature */}
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-16 w-16 shrink-0 rounded-lg object-cover"
                        />

                        {/* Détails de l'article */}
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold leading-tight text-foreground">
                              {item.title}
                            </h3>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="shrink-0 text-muted-foreground transition-colors hover:text-destructive"
                              aria-label="Retirer du panier"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <span className="mt-0.5 text-sm font-bold text-primary">
                            {formatPrice(item.price)}
                          </span>

                          {/* Contrôles de quantité */}
                          <div className="mt-auto flex items-center gap-2 pt-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg glass-light hover:scale-110 transition-transform"
                              aria-label="Diminuer la quantité"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-6 text-center text-sm font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg glass-light hover:scale-110 transition-transform"
                              aria-label="Augmenter la quantité"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* ===== Pied du drawer — Total et actions ===== */}
            {items.length > 0 && (
              <motion.div
                className="border-t border-border/40 p-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {/* Sous-total */}
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Sous-total</span>
                  <span className="text-xl font-bold text-foreground">
                    {formatPrice(totalPrice)}
                  </span>
                </div>

                {/* Bouton de commande — redirige vers la page de checkout */}
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="block w-full"
                >
                  <motion.button
                    className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Passer la commande
                  </motion.button>
                </Link>

                {/* Vider le panier */}
                <button
                  onClick={clearCart}
                  className="mt-3 w-full rounded-xl py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-destructive"
                >
                  Vider le panier
                </button>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
