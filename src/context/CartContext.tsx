'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import { Product, CartItem } from '@/types/product'
import { getWilayaByCode } from '@/data/wilayas'

// ---------- Types ----------

interface CartContextType {
  items: CartItem[]
  cart: CartItem[]
  isOpen: boolean
  selectedWilayaCode: number | null
  deliveryType: 'home' | 'desk'
  addToCart: (product: Product, options?: { selectedColor?: string; selectedColorName?: string; selectedSize?: string }) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  totalPrice: number
  totalAmount: number
  itemCount: number
  setSelectedWilaya: (code: number | null) => void
  setDeliveryType: (type: 'home' | 'desk') => void
  shippingFee: number
  totalWithShipping: number
}

const LOCAL_STORAGE_KEY = 'shopera-cart-storage'

// ---------- Helper : charger le localStorage (côté client uniquement) ----------

interface PersistedState {
  items: CartItem[]
  selectedWilayaCode: number | null
  deliveryType: 'home' | 'desk'
}

function loadCartFromStorage(): PersistedState {
  if (typeof window === 'undefined') {
    return { items: [], selectedWilayaCode: null, deliveryType: 'home' }
  }
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!raw) return { items: [], selectedWilayaCode: null, deliveryType: 'home' }
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      selectedWilayaCode: typeof parsed.selectedWilayaCode === 'number' ? parsed.selectedWilayaCode : null,
      deliveryType: parsed.deliveryType === 'home' || parsed.deliveryType === 'desk' ? parsed.deliveryType : 'home',
    }
  } catch {
    return { items: [], selectedWilayaCode: null, deliveryType: 'home' }
  }
}

function saveCartToStorage(state: PersistedState): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state))
  } catch {
    // localStorage peut être bloqué (incognito, etc.) → on ignore silencieusement
  }
}

// ---------- Contexte ----------

const CartContext = createContext<CartContextType | null>(null)

// ---------- Provider ----------

export function CartProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [selectedWilayaCode, setSelectedWilayaCode] = useState<number | null>(null)
  const [deliveryType, setDeliveryTypeState] = useState<'home' | 'desk'>('home')

  // Hydratation depuis localStorage (un seul passage, côté client uniquement)
  useEffect(() => {
    setMounted(true)
    const persisted = loadCartFromStorage()
    setItems(persisted.items)
    setSelectedWilayaCode(persisted.selectedWilayaCode)
    setDeliveryTypeState(persisted.deliveryType)
  }, [])

  // Persistance à chaque modification (seulement après montage)
  useEffect(() => {
    if (!mounted) return
    saveCartToStorage({ items, selectedWilayaCode, deliveryType })
  }, [items, selectedWilayaCode, deliveryType, mounted])

  // ---------- Fonctions du panier ----------

  const addToCart = useCallback((product: Product, options?: { selectedColor?: string; selectedColorName?: string; selectedSize?: string }) => {
    setItems((prev) => {
      const safePrev = Array.isArray(prev) ? prev : []
      const existing = safePrev.find((item) => item.product.id === product.id)
      if (existing) {
        return safePrev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...safePrev, { product, quantity: 1, ...options }]
    })
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => {
      const safePrev = Array.isArray(prev) ? prev : []
      return safePrev.filter((item) => item.product.id !== productId)
    })
  }, [])

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId)
        return
      }
      setItems((prev) => {
        const safePrev = Array.isArray(prev) ? prev : []
        return safePrev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      })
    },
    [removeFromCart]
  )

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const toggleCart = useCallback(() => {
    setIsOpen((prev) => !prev)
  }, [])

  const openCart = useCallback(() => {
    setIsOpen(true)
  }, [])

  const closeCart = useCallback(() => {
    setIsOpen(false)
  }, [])

  const setSelectedWilaya = useCallback((code: number | null) => {
    setSelectedWilayaCode(code)
  }, [])

  const setDeliveryType = useCallback((type: 'home' | 'desk') => {
    setDeliveryTypeState(type)
  }, [])

  // ---------- Valeurs dérivées (sécurisées) ----------

  const safeItems = Array.isArray(items) ? items : []

  const totalPrice = safeItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  const itemCount = safeItems.reduce((count, item) => count + item.quantity, 0)

  const shippingFee = (() => {
    if (!selectedWilayaCode) return 0
    const wilaya = getWilayaByCode(selectedWilayaCode)
    if (!wilaya) return 0
    return deliveryType === 'home' ? wilaya.homeFee : wilaya.deskFee
  })()

  const totalWithShipping = totalPrice + shippingFee

  // ---------- Valeur du contexte ----------

  const value: CartContextType = {
    items: safeItems,
    cart: safeItems,
    isOpen,
    selectedWilayaCode,
    deliveryType,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    totalPrice,
    totalAmount: totalPrice,
    itemCount,
    setSelectedWilaya,
    setDeliveryType,
    shippingFee,
    totalWithShipping,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// ---------- Hook personnalisé ----------

export function useCart(): CartContextType {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a <CartProvider />')
  }
  return context
}