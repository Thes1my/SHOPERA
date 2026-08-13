'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type { CartItem } from '@/types/product'
import { supabase } from '@/lib/supabase/client'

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
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<boolean>
  getOrderById: (orderId: string) => Order | undefined
}

const LOCAL_STORAGE_KEY = 'shopera-order-storage'

// --- Normalisation des statuts DB <-> UI ---
// La base de données utilise des clés anglaises (alignées sur l'API route et le type SupabaseOrder) :
// pending, paid, shipped, completed, cancelled
// L'interface utilise des libellés français : En attente, Confirmée, Expédiée, Livrée, Annulée

export const DB_STATUS_TO_UI: Record<string, OrderStatus> = {
  pending: 'En attente',
  paid: 'Confirmée',
  shipped: 'Expédiée',
  completed: 'Livrée',
  cancelled: 'Annulée',
}

export const UI_STATUS_TO_DB: Record<OrderStatus, string> = {
  'En attente': 'pending',
  'Confirmée': 'paid',
  'Expédiée': 'shipped',
  'Livrée': 'completed',
  'Annulée': 'cancelled',
}

export function normalizeStatusFromDB(status?: string | null): OrderStatus {
  const normalized = (status || '').trim().toLowerCase().replace(/[\s_-]+/g, '_')

  // Gère toutes les variantes (français avec/sans accents, anglais)
  if (['en_attente', 'pending', 'attente', 'enattente'].includes(normalized)) return 'En attente'
  if (['confirmee', 'confirmed', 'paid', 'confirmée', 'confirmé', 'confirme', 'confirmer'].includes(normalized)) return 'Confirmée'
  if (['expediee', 'shipped', 'shipping', 'expédiée', 'expedie', 'envoyee', 'envoyé'].includes(normalized)) return 'Expédiée'
  if (['livree', 'delivered', 'completed', 'complete', 'livrée', 'livre'].includes(normalized)) return 'Livrée'
  if (['annulee', 'cancelled', 'canceled', 'cancel', 'annulée', 'annule', 'annuler'].includes(normalized)) return 'Annulée'

  return DB_STATUS_TO_UI[normalized] || 'En attente'
}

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

  /**
   * Met à jour le statut d'une commande :
   * 1. Envoie directement la valeur du statut choisie (libellé UI) à Supabase
   * 2. En cas d'erreur, affiche un message explicite dans la console sans bloquer l'interface
   * 3. En cas de succès, met à jour le state local pour recalculer automatiquement les statistiques
   */
  const updateOrderStatus = useCallback(async (orderId: string, status: OrderStatus): Promise<boolean> => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId)
        .select()

      if (error) {
        // Message d'erreur explicite dans la console, l'interface n'est pas bloquée
        console.error(
          `[OrderContext] Échec de la mise à jour du statut de la commande ${orderId} vers "${status}" :`,
          (error as any)?.message || (error as any)?.details || error
        )
        return false
      }

      // Succès → mise à jour du state local pour recalculer les cartes de statistiques
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status } : order
        )
      )

      return true
    } catch (err) {
      // Erreur réseau : message explicite, l'interface n'est pas bloquée
      console.error(
        `[OrderContext] Erreur réseau lors de la mise à jour du statut de la commande ${orderId} :`,
        (err as any)?.message || (err as any)?.details || err
      )
      return false
    }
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