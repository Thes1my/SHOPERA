'use client';

import { createContext, useContext, useState, useEffect } from 'react';

// ===== Contexte du panier =====
// Gère l'état global du panier : articles, ouverture/fermeture du drawer, totaux.

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // Liste des articles dans le panier (chaque article = produit + quantité)
  const [items, setItems] = useState([]);
  // Contrôle l'ouverture du drawer du panier
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Ajoute un produit au panier (ou incrémente sa quantité s'il existe déjà)
  function addToCart(product) {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Ouvre automatiquement le drawer lors de l'ajout
    setIsCartOpen(true);
  }

  // Retire complètement un article du panier
  function removeFromCart(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  // Met à jour la quantité d'un article (min 1)
  function updateQuantity(id, quantity) {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }

  // Vide entièrement le panier
  function clearCart() {
    setItems([]);
  }

  // Nombre total d'articles (somme des quantités)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  // Prix total du panier
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const value = {
    items,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Hook personnalisé pour accéder au contexte du panier
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart doit être utilisé à l\'intérieur de CartProvider');
  }
  return context;
}
