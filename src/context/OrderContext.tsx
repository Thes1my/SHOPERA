'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type { CartItem } from '@/types/product'

export type OrderStatus = 'En attente' | 'Confirmée' | 'Expédiée' | 'Livrée' | 'Annulée'

export interface Order {
  id: string
  client: {
    fullName: string
    phone: string
  }
  wilaya: string
  commune: string
  deliveryType: 'home' | 'desk'
  address: string
  items: CartItem[]
  subtotal: number
  shippingFee: number
  total: number
  status: OrderStatus
  date: string
}

interface OrderContextType {
  orders: Order[]
  addOrder: (order: Omit<Order, 'id' | 'status' | 'date'>) => string
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  getOrderById: (orderId: string) => Order | undefined
}

const LOCAL_STORAGE_KEY = 'shopera-order-storage'

function loadOrdersFromStorage(): Order[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveOrdersToStorage(orders: Order[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders))
  } catch {
    // localStorage peut être bloqué → on ignore silencieusement
  }
}

const OrderContext = createContext<OrderContextType | null>(null)

export function OrderProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const [orders, setOrders] = useState<Order[]>([])

  // Hydratation depuis localStorage (un seul passage, côté client uniquement)
  useEffect(() => {
    setMounted(true)
    const persisted = loadOrdersFromStorage()
    setOrders(persisted)
  }, [])

  // Persistance à chaque modification (seulement après montage)
  useEffect(() => {
    if (!mounted) return
    saveOrdersToStorage(orders)
  }, [orders, mounted])

  const addOrder = useCallback((orderData: Omit<Order, 'id' | 'status' | 'date'>) => {
    const id = `SH-${Date.now().toString(36).toUpperCase()}`
    const newOrder: Order = {
      ...orderData,
      id,
      status: 'En attente',
      date: new Date().toISOString(),
    }
    setOrders((prev) => [newOrder, ...prev])
    return id
  }, [])

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    )
  }, [])

  const getOrderById = useCallback(
    (orderId: string) => orders.find((order) => order.id === orderId),
    [orders]
  )

  const value: OrderContextType = {
    orders,
    addOrder,
    updateOrderStatus,
    getOrderById,
  }

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}

export function useOrder(): OrderContextType {
  const context = useContext(OrderContext)
  if (!context) {
    throw new Error('useOrder must be used within a <OrderProvider />')
  }
  return context
}