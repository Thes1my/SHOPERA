'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingCart,
  Clock,
  Truck,
  CheckCircle,
  XCircle,
  Eye,
  X,
  Phone,
  MapPin,
  Package,
  Printer,
  FileText,
} from 'lucide-react'
import { type MockOrder } from '@/data/mockData'
import { useOrder, type OrderStatus, normalizeStatusFromDB } from '@/context/OrderContext'
import { supabase } from '@/lib/supabase/client'

interface SupabaseOrderRecord {
  id?: string
  created_at?: string | null
  status?: string | null
  client_full_name?: string | null
  client_phone?: string | null
  wilaya?: string | null
  commune?: string | null
  delivery_type?: string | null
  address?: string | null
  subtotal?: number | null
  shipping_fee?: number | null
  total?: number | null
  items?: Array<Record<string, unknown>> | null
  order_items?: Array<Record<string, unknown>> | null
  profile?: Record<string, unknown> | null
}

// Utilise la normalisation centralisée depuis OrderContext
// (gère pending, en_attente, En attente, confirmed, expediee, etc.)
function normalizeStatus(status?: string | null): MockOrder['status'] {
  return normalizeStatusFromDB(status)
}

const STATUS_STYLES: Record<string, string> = {
  'En attente': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Confirmée': 'bg-neutral-950 text-white border-zinc-800',
  'Expédiée': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'Livrée': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'Annulée': 'bg-red-500/20 text-red-400 border-red-500/30',
}

const STATUS_TABS = [
  'Toutes',
  'En attente',
  'Confirmée',
  'Expédiée',
  'Livrée',
  'Annulée',
] as const

type StatusTab = (typeof STATUS_TABS)[number]

export default function AdminOrdersPage() {
  const { updateOrderStatus } = useOrder()
  const [activeTab, setActiveTab] = useState<StatusTab>('Toutes')
  const [selectedOrder, setSelectedOrder] = useState<MockOrder | null>(null)
  const [orderStatuses, setOrderStatuses] = useState<Record<string, string>>({})
  const [supabaseOrders, setSupabaseOrders] = useState<MockOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [ordersError, setOrdersError] = useState('')

  /**
   * Gère le changement de statut d'une commande :
   * 1. Met à jour l'UI de façon optimiste (select / boutons)
   * 2. Persiste dans Supabase via updateOrderStatus
   * 3. En cas de succès, met à jour supabaseOrders pour recalculer les cartes de statistiques
   * 4. En cas d'échec, restaure l'ancien statut dans l'UI
   */
  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    const previousStatus = orderStatuses[orderId] || supabaseOrders.find((o) => o.id === orderId)?.status

    // Mise à jour optimiste de l'UI
    setOrderStatuses((prev) => ({
      ...prev,
      [orderId]: newStatus,
    }))

    const success = await updateOrderStatus(orderId, newStatus)

    if (success) {
      // Recalcul automatique des cartes de statistiques
      setSupabaseOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      )
    } else {
      // Échec → on restaure l'ancien statut dans l'UI
      console.error(
        `[AdminOrders] Impossible de mettre à jour le statut de la commande ${orderId} vers "${newStatus}".`
      )
      setOrderStatuses((prev) => {
        const next = { ...prev }
        if (previousStatus) {
          next[orderId] = previousStatus
        } else {
          delete next[orderId]
        }
        return next
      })
    }
  }

  useEffect(() => {
    let isActive = true

    const loadOrders = async () => {
      setLoading(true)
      setOrdersError('')

      // Requête simple sur la table orders (colonnes nécessaires uniquement)
      const { data, error } = await supabase
        .from('orders')
        .select(
          'id, created_at, status, client_full_name, client_phone, wilaya, commune, delivery_type, address, subtotal, shipping_fee, total'
        )
        .order('created_at', { ascending: false })

      if (!isActive) return

      if (error) {
        setOrdersError(error.message || 'Impossible de charger les commandes depuis Supabase.')
        setSupabaseOrders([])
        setLoading(false)
        return
      }

      const mappedOrders: MockOrder[] = (data as SupabaseOrderRecord[] | null)?.map((order) => {
        // --- Extraction tolérante du nom client ---
        // Gère indifféremment : client_full_name, client_name, customer_name, full_name, name
        const rawName =
          (order as any)?.client_full_name ||
          (order as any)?.client_name ||
          (order as any)?.customer_name ||
          (order as any)?.full_name ||
          (order as any)?.name ||
          'Client invité'

        const fullName = String(rawName || 'Client invité').trim() || 'Client invité'
        const nameParts = fullName.split(/\s+/)
        const firstName = nameParts[0] || 'Client'
        const lastName = nameParts.slice(1).join(' ') || ''

        // --- Extraction tolérante du téléphone ---
        // Gère indifféremment : client_phone, phone, phone_number, mobile
        const rawPhone =
          (order as any)?.client_phone ||
          (order as any)?.phone ||
          (order as any)?.phone_number ||
          (order as any)?.mobile ||
          '—'
        const phone = String(rawPhone || '—').trim() || '—'

        // --- Extraction tolérante du total ---
        // Gère indifféremment : total, total_price, total_amount
        const rawTotal =
          (order as any)?.total ?? (order as any)?.total_price ?? (order as any)?.total_amount ?? 0
        const total = Number(rawTotal) || 0

        // --- Extraction tolérante du sous-total ---
        const rawSubtotal =
          (order as any)?.subtotal ?? (order as any)?.subtotal_price ?? 0
        const subtotal = Number(rawSubtotal) || 0

        // --- Extraction tolérante des frais de livraison ---
        const rawShipping =
          (order as any)?.shipping_fee ?? (order as any)?.shipping ?? (order as any)?.delivery_fee ?? 0
        const shippingFee = Number(rawShipping) || 0

        // --- Extraction tolérante de la wilaya / commune ---
        const wilaya = String((order as any)?.wilaya || '—')
        const commune = String((order as any)?.commune || '—')

        // --- Extraction tolérante de l'adresse ---
        const address = String((order as any)?.address || '')

        // --- Extraction tolérante du type de livraison ---
        const rawDeliveryType = String((order as any)?.delivery_type || 'home').toLowerCase()
        const deliveryType = rawDeliveryType === 'desk' ? 'desk' : 'home'

        // --- Extraction tolérante de la date ---
        const date = String((order as any)?.created_at || (order as any)?.placed_at || new Date().toISOString())

        // --- Extraction tolérante des produits (order_items / items) ---
        const itemSource = Array.isArray((order as any)?.order_items)
          ? (order as any)?.order_items
          : Array.isArray((order as any)?.items)
            ? (order as any)?.items
            : []

        const products = (itemSource || []).map((item: any) => {
          const productName =
            typeof item?.product_name === 'string'
              ? item.product_name
              : typeof item?.name === 'string'
                ? item.name
                : typeof item?.title === 'string'
                  ? item.title
                  : 'Produit'

          const selectedColor = typeof item?.selected_color === 'string' ? item.selected_color : ''
          const selectedSize = typeof item?.selected_size === 'string' ? item.selected_size : ''
          const variant = [selectedColor, selectedSize].filter(Boolean).join(' / ')

          return {
            name: productName,
            variant,
            quantity: Number(item?.quantity ?? 1),
            price: Number(item?.price ?? item?.unit_price ?? 0),
          }
        })

        return {
          id: order.id || `order-${Math.random().toString(36).slice(2)}`,
          client: {
            firstName,
            lastName,
            phone,
          },
          wilaya,
          commune,
          deliveryType,
          products,
          subtotal,
          shippingFee,
          discount: 0,
          total,
          status: normalizeStatus(order.status),
          date,
          address,
        }
      }) || []

      setSupabaseOrders(mappedOrders)
      setLoading(false)
    }

    void loadOrders()

    return () => {
      isActive = false
    }
  }, [])

  const handlePrintDeliveryNote = (order: MockOrder) => {
    const printWindow = window.open('', '_blank', 'width=800,height=600')
    if (!printWindow) return

    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Bon de livraison - ${order.id}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: Arial, sans-serif; 
              padding: 40px; 
              background: #fff;
              color: #000;
            }
            .header { 
              text-align: center; 
              border-bottom: 3px solid #000; 
              padding-bottom: 20px; 
              margin-bottom: 30px;
            }
            .logo { 
              font-size: 28px; 
              font-weight: bold; 
              margin-bottom: 10px;
            }
            .subtitle {
              font-size: 14px;
              color: #666;
            }
            .order-info {
              background: #f5f5f5;
              padding: 15px;
              border-radius: 8px;
              margin-bottom: 20px;
            }
            .info-row {
              display: flex;
              justify-content: space-between;
              margin-bottom: 8px;
            }
            .info-label {
              font-weight: bold;
              color: #333;
            }
            .info-value {
              color: #666;
            }
            .client-section {
              margin-bottom: 20px;
            }
            .section-title {
              font-size: 18px;
              font-weight: bold;
              margin-bottom: 10px;
              color: #000;
            }
            .products-table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 20px;
            }
            .products-table th {
              background: #f0f0f0;
              padding: 10px;
              text-align: left;
              border-bottom: 2px solid #000;
            }
            .products-table td {
              padding: 10px;
              border-bottom: 1px solid #ddd;
            }
            .totals {
              margin-top: 20px;
              padding: 15px;
              background: #f5f5f5;
              border-radius: 8px;
            }
            .total-row {
              display: flex;
              justify-content: space-between;
              margin-bottom: 8px;
            }
            .total-final {
              font-size: 20px;
              font-weight: bold;
              border-top: 2px solid #000;
              padding-top: 10px;
              margin-top: 10px;
            }
            .footer {
              margin-top: 40px;
              text-align: center;
              font-size: 12px;
              color: #666;
              border-top: 1px solid #ddd;
              padding-top: 20px;
            }
            @media print {
              body { padding: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">SHOPERA</div>
            <div class="subtitle">Bon de livraison</div>
          </div>

          <div class="order-info">
            <div class="info-row">
              <span class="info-label">N° Commande:</span>
              <span class="info-value">${order.id}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Date:</span>
              <span class="info-value">${new Date(order.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Statut:</span>
              <span class="info-value">${order.status}</span>
            </div>
          </div>

          <div class="client-section">
            <div class="section-title">Informations client</div>
            <p><strong>Nom:</strong> ${order.client.firstName} ${order.client.lastName}</p>
            <p><strong>Téléphone:</strong> ${order.client.phone}</p>
            <p><strong>Wilaya:</strong> ${order.wilaya}</p>
            <p><strong>Commune:</strong> ${order.commune}</p>
            ${order.address ? `<p><strong>Adresse:</strong> ${order.address}</p>` : ''}
            <p><strong>Livraison:</strong> ${order.deliveryType === 'home' ? 'À domicile' : 'Stop Desk'}</p>
          </div>

          <div class="products-section">
            <div class="section-title">Détail des articles</div>
            <table class="products-table">
              <thead>
                <tr>
                  <th>Produit</th>
                  <th>Quantité</th>
                  <th>Prix unitaire</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                ${order.products.map(item => `
                  <tr>
                    <td>${item.name}${item.variant ? `<br><small>${item.variant}</small>` : ''}</td>
                    <td>${item.quantity}</td>
                    <td>${item.price.toLocaleString('fr-DZ')} DA</td>
                    <td>${(item.price * item.quantity).toLocaleString('fr-DZ')} DA</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="totals">
            <div class="total-row">
              <span>Sous-total:</span>
              <span>${order.subtotal.toLocaleString('fr-DZ')} DA</span>
            </div>
            <div class="total-row">
              <span>Livraison:</span>
              <span>${order.shippingFee.toLocaleString('fr-DZ')} DA</span>
            </div>
            ${order.discount > 0 ? `
              <div class="total-row">
                <span>Remise:</span>
                <span>-${order.discount.toLocaleString('fr-DZ')} DA</span>
              </div>
            ` : ''}
            <div class="total-row total-final">
              <span>Total:</span>
              <span>${order.total.toLocaleString('fr-DZ')} DA</span>
            </div>
          </div>

          <div class="footer">
            <p>SHOPERA - Votre destination premium pour les produits tech et lifestyle</p>
            <p>Livraison dans toute l'Algérie • Paiement à la livraison</p>
          </div>
        </body>
      </html>
    `

    printWindow.document.write(printContent)
    printWindow.document.close()
    setTimeout(() => {
      printWindow.print()
    }, 500)
  }

  const allOrders = useMemo(() => supabaseOrders, [supabaseOrders])

  // Calcul dynamique des compteurs en filtrant la liste chargée
  const summary = useMemo(() => {
    const total = allOrders.length
    const pending = allOrders.filter((o) => o.status === 'En attente').length
    const confirmed = allOrders.filter((o) => o.status === 'Confirmée').length
    const shipped = allOrders.filter((o) => o.status === 'Expédiée').length
    const delivered = allOrders.filter((o) => o.status === 'Livrée').length
    const cancelled = allOrders.filter((o) => o.status === 'Annulée').length
    return { total, pending, confirmed, shipped, delivered, cancelled }
  }, [allOrders])

  // Filtrage par statut
  const filteredOrders = useMemo(() => {
    if (activeTab === 'Toutes') return allOrders
    return allOrders.filter((o) => o.status === activeTab)
  }, [activeTab, allOrders])

  const SUMMARY_CARDS = [
    {
      label: 'Total Commandes',
      value: summary.total,
      icon: ShoppingCart,
      color: 'text-zinc-400',
      bg: 'bg-neutral-950',
    },
    {
      label: 'En attente',
      value: summary.pending,
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
    {
      label: 'Confirmées',
      value: summary.confirmed,
      icon: CheckCircle,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      label: 'Expédiées',
      value: summary.shipped,
      icon: Truck,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
    {
      label: 'Livrées',
      value: summary.delivered,
      icon: CheckCircle,
      color: 'text-emerald-600',
      bg: 'bg-emerald-100',
    },
    {
      label: 'Annulées',
      value: summary.cancelled,
      icon: XCircle,
      color: 'text-red-600',
      bg: 'bg-red-100',
    },
  ]

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
          Gestion des Commandes
        </h1>
        <p className="text-zinc-400 font-sans mt-1">
          Suivez et gérez toutes les commandes de la boutique.
        </p>
      </motion.div>

      {ordersError ? (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {ordersError}
        </div>
      ) : null}

      {loading ? (
        <div className="mb-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 text-sm text-zinc-400">
          Chargement des commandes depuis Supabase...
        </div>
      ) : null}

      {/* Cartes de résumé */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {SUMMARY_CARDS.map((card, index) => {
          const Icon = card.icon
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 sm:p-5"
            >
              <div className={`p-2.5 sm:p-3 rounded-xl ${card.bg} w-fit mb-3`}>
                <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${card.color}`} />
              </div>
              <p className="text-xl sm:text-2xl font-display font-bold text-white">
                {card.value}
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-0.5">
                {card.label}
              </p>
            </motion.div>
          )
        })}
      </div>

      {/* Onglets de statut */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden"
      >
        <div className="flex flex-wrap gap-1 p-3 border-b border-zinc-800">
          {STATUS_TABS.map((tab) => {
            const count =
              tab === 'Toutes'
                ? allOrders.length
                : allOrders.filter((o) => o.status === tab).length
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all min-h-[40px] ${
                  activeTab === tab
                    ? 'bg-emerald-500 text-white'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                {tab}
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab
                      ? 'bg-white/20 text-white'
                      : 'bg-zinc-800 text-zinc-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Tableau desktop */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/80">
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  N° Commande
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Client
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Wilaya / Commune
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Livraison
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Total
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Statut
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Date
                </th>
                <th className="text-right text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-900/40 transition-colors text-zinc-200">
                  <td className="px-6 py-4 text-sm font-mono text-white">
                    {order.id}
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-white">
                      {order.client.firstName} {order.client.lastName}
                    </p>
                    <p className="text-xs text-zinc-400">{order.client.phone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-zinc-300">{order.wilaya}</p>
                    <p className="text-xs text-zinc-400">{order.commune}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-lg ${
                        order.deliveryType === 'home'
                          ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                          : 'bg-neutral-950 text-white border border-neutral-800'
                      }`}
                    >
                      {order.deliveryType === 'home' ? '🏠 Domicile' : '🏢 Bureau'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-white">
                    {order.total.toLocaleString('fr-DZ')} DA
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={orderStatuses[order.id] || order.status}
                      onChange={(e) => {
                        handleStatusChange(order.id, e.target.value as OrderStatus)
                      }}
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border appearance-none cursor-pointer pr-7 bg-zinc-800 border-zinc-700 text-white focus:border-zinc-600 rounded-lg`}
                    >
                      {['En attente', 'Confirmée', 'Expédiée', 'Livrée', 'Annulée'].map(
                        (status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        )
                      )}
                    </select>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400">
                    {new Date(order.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handlePrintDeliveryNote(order)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 bg-neutral-900/30 hover:bg-neutral-800/40 rounded-lg transition-colors min-h-[36px]"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Bon de livraison
                      </button>
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-lg transition-colors min-h-[36px]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Détail
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cartes mobile/tablette */}
        <div className="lg:hidden divide-y divide-zinc-800/50">
          {filteredOrders.map((order) => (
            <div key={order.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-mono text-white">{order.id}</span>
                  <select
                    value={orderStatuses[order.id] || order.status}
                    onChange={(e) => {
                      handleStatusChange(order.id, e.target.value as OrderStatus)
                    }}
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border appearance-none cursor-pointer pr-7 ${
                      STATUS_STYLES[orderStatuses[order.id] || order.status]
                    }`}
                  >
                    {['En attente', 'Confirmée', 'Expédiée', 'Livrée', 'Annulée'].map(
                      (status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      )
                    )}
                  </select>
                </div>
              <p className="text-sm font-medium text-white mb-1">
                {order.client.firstName} {order.client.lastName}
              </p>
              <p className="text-xs text-zinc-400 mb-2">
                {order.wilaya} • {order.commune}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-semibold text-white">
                    {order.total.toLocaleString('fr-DZ')} DA
                  </span>
                  <span className="text-xs text-zinc-500 ml-2">
                    {new Date(order.date).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePrintDeliveryNote(order)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 bg-neutral-900/30 hover:bg-neutral-800/40 rounded-lg transition-colors min-h-[36px]"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Bon de livraison
                  </button>
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-lg transition-colors min-h-[36px]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Détail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredOrders.length === 0 && (
          <div className="p-12 text-center">
            <ShoppingCart className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-400 font-sans">Aucune commande dans cette catégorie.</p>
          </div>
        )}
      </motion.div>

      {/* Modal détail commande */}
      <AnimatePresence>
        {selectedOrder && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-900 rounded-2xl shadow-2xl z-50 border border-zinc-800 print:shadow-none print:border-0"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-zinc-800 sticky top-0 bg-zinc-900 rounded-t-2xl z-10">
                <div>
                  <h2 className="text-xl font-display font-bold text-white">
                    Commande {selectedOrder.id}
                  </h2>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    {new Date(selectedOrder.date).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                    aria-label="Imprimer"
                  >
                    <Printer className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                    aria-label="Fermer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Statut */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-zinc-300">Statut</span>
                  <select
                    value={orderStatuses[selectedOrder.id] || selectedOrder.status}
                    onChange={(e) => {
                      handleStatusChange(selectedOrder.id, e.target.value as OrderStatus)
                    }}
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border appearance-none cursor-pointer pr-8 ${
                      STATUS_STYLES[orderStatuses[selectedOrder.id] || selectedOrder.status]
                    }`}
                  >
                    {['En attente', 'Confirmée', 'Expédiée', 'Livrée', 'Annulée'].map(
                      (status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      )
                    )}
                  </select>
                </div>

                {/* Client */}
                <div className="bg-zinc-800/50 rounded-xl p-4 space-y-2">
                  <h3 className="text-sm font-semibold text-white mb-2">Client</h3>
                  <p className="text-sm text-zinc-300">
                    {selectedOrder.client.firstName} {selectedOrder.client.lastName}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-zinc-400">
                    <Phone className="w-4 h-4 text-zinc-500" />
                    {selectedOrder.client.phone}
                  </div>
                  {selectedOrder.client.secondaryPhone && (
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Phone className="w-4 h-4 text-zinc-500" />
                      {selectedOrder.client.secondaryPhone}
                    </div>
                  )}
                </div>

                {/* Livraison */}
                <div className="bg-zinc-800/50 rounded-xl p-4 space-y-2">
                  <h3 className="text-sm font-semibold text-white mb-2">Livraison</h3>
                  <div className="flex items-center gap-2 text-sm text-zinc-400">
                    <MapPin className="w-4 h-4 text-zinc-500" />
                    {selectedOrder.wilaya} — {selectedOrder.commune}
                  </div>
                  <p className="text-sm text-zinc-400 pl-6">{selectedOrder.address}</p>
                  <div className="pt-2">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-lg ${
                        selectedOrder.deliveryType === 'home'
                          ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                          : 'bg-neutral-950 text-white border border-neutral-800'
                      }`}
                    >
                      {selectedOrder.deliveryType === 'home'
                        ? '🏠 Livraison à domicile'
                        : '🏢 Stop Desk / Bureau'}
                    </span>
                  </div>
                </div>

                {/* Produits */}
                <div className="bg-zinc-800/50 rounded-xl p-4">
                  <h3 className="text-sm font-semibold text-white mb-3">Produits</h3>
                  <div className="space-y-2">
                    {selectedOrder.products.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between py-2 border-b border-zinc-800 last:border-0"
                      >
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4 text-zinc-500" />
                          <div>
                            <p className="text-sm font-medium text-white">
                              {item.name}
                            </p>
                            {item.variant && (
                              <p className="text-xs text-zinc-400">{item.variant}</p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-white">
                            {item.price.toLocaleString('fr-DZ')} DA
                          </p>
                          <p className="text-xs text-zinc-500">Qté: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Totaux */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Sous-total</span>
                    <span className="text-white font-medium">
                      {selectedOrder.subtotal.toLocaleString('fr-DZ')} DA
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Livraison</span>
                    <span className="text-white font-medium">
                      {selectedOrder.shippingFee.toLocaleString('fr-DZ')} DA
                    </span>
                  </div>
                  {selectedOrder.discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">Remise</span>
                      <span className="text-red-400 font-medium">
                        -{selectedOrder.discount.toLocaleString('fr-DZ')} DA
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-zinc-800">
                    <span className="text-white">Total</span>
                    <span className="text-emerald-400">
                      {selectedOrder.total.toLocaleString('fr-DZ')} DA
                    </span>
                  </div>
                </div>

                {/* Actions changer statut */}
                <div className="pt-4 border-t border-zinc-800">
                  <p className="text-sm font-medium text-zinc-300 mb-3">
                    Changer le statut
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['En attente', 'Confirmée', 'Expédiée', 'Livrée', 'Annulée'].map(
                      (status) => (
                        <button
                          key={status}
                          onClick={() => {
                            handleStatusChange(selectedOrder.id, status as OrderStatus)
                          }}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors min-h-[36px] ${
                            (orderStatuses[selectedOrder.id] || selectedOrder.status) === status
                              ? STATUS_STYLES[status]
                              : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700'
                          }`}
                        >
                          {status}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}