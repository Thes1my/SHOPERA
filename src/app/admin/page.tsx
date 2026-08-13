'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  Package,
  ShoppingCart,
  TrendingUp,
  DollarSign,
  ArrowUp,
  ArrowDown,
  Plus,
  Users,
  Clock,
  RefreshCw,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useProduct } from '@/context/ProductContext'
import { normalizeStatusFromDB, type OrderStatus } from '@/context/OrderContext'
import { supabase } from '@/lib/supabase/client'

const STATUS_STYLES: Record<string, string> = {
  'En attente': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  'Confirmée': 'bg-neutral-950 text-white border-zinc-800',
  'Expédiée': 'bg-purple-100 text-purple-700 border-purple-200',
  'Livrée': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Annulée': 'bg-red-100 text-red-700 border-red-200',
}

interface SupabaseOrderRecord {
  id?: string
  created_at?: string | null
  status?: string | null
  client_full_name?: string | null
  client_phone?: string | null
  wilaya?: string | null
  total?: number | null
}

interface DashboardOrder {
  id: string
  clientName: string
  phone: string
  wilaya: string
  total: number
  status: OrderStatus
  date: string
}

type PeriodFilter = 'Par Heure' | 'Par Jour' | 'Par Mois' | 'Par Année'

// Mappe les lignes brutes Supabase vers le modèle du dashboard
function mapOrdersFromDB(rows: SupabaseOrderRecord[] | null | undefined): DashboardOrder[] {
  return (rows ?? []).map((order) => {
    const rawName =
      (order as any)?.client_full_name ||
      (order as any)?.client_name ||
      (order as any)?.customer_name ||
      (order as any)?.full_name ||
      (order as any)?.name ||
      'Client invité'
    const clientName = String(rawName || 'Client invité').trim() || 'Client invité'

    const rawPhone =
      (order as any)?.client_phone ||
      (order as any)?.phone ||
      (order as any)?.phone_number ||
      (order as any)?.mobile ||
      '—'
    const phone = String(rawPhone || '—').trim() || '—'

    const rawTotal =
      (order as any)?.total ?? (order as any)?.total_price ?? (order as any)?.total_amount ?? 0
    const total = Number(rawTotal) || 0

    const wilaya = String((order as any)?.wilaya || '—')
    const date = String((order as any)?.created_at || (order as any)?.placed_at || new Date().toISOString())

    return {
      id: order.id || `order-${Math.random().toString(36).slice(2)}`,
      clientName,
      phone,
      wilaya,
      total,
      status: normalizeStatusFromDB(order.status),
      date,
    }
  })
}

export default function AdminDashboard() {
  const router = useRouter()
  const { products } = useProduct()
  const [orders, setOrders] = useState<DashboardOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [ordersError, setOrdersError] = useState('')
  const [period, setPeriod] = useState<PeriodFilter>('Par Mois')
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  // Chargement des commandes réelles depuis Supabase
  const loadOrders = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true)
    setOrdersError('')

    const { data, error } = await supabase
      .from('orders')
      .select('id, created_at, status, client_full_name, client_phone, wilaya, total')
      .order('created_at', { ascending: false })

    if (!mountedRef.current) return

    if (error) {
      setOrdersError(error.message || 'Impossible de charger les commandes depuis Supabase.')
      setOrders([])
      setLoading(false)
      return
    }

    setOrders(mapOrdersFromDB(data as SupabaseOrderRecord[] | null))
    setLoading(false)
  }, [])

  useEffect(() => {
    void loadOrders()

    // Rafraîchissement automatique toutes les 60 secondes
    const interval = setInterval(() => {
      void loadOrders(false)
    }, 60000)

    return () => clearInterval(interval)
  }, [loadOrders])

  const handleRefresh = () => {
    void loadOrders()
  }

  // --- Calcul des 4 KPIs ---

  // Total Ventes : somme du champ total des commandes avec statut 'Livrée' ou 'Confirmée'
  const totalSales = useMemo(
    () =>
      orders
        .filter((o) => o.status === 'Livrée' || o.status === 'Confirmée')
        .reduce((sum, o) => sum + o.total, 0),
    [orders]
  )

  // Commandes en attente : statut 'En attente'
  const pendingOrders = useMemo(
    () => orders.filter((o) => o.status === 'En attente').length,
    [orders]
  )

  // Produits en stock : nombre total de produits dans la table products
  const totalStock = useMemo(() => products.length, [products])

  // Clients : nombre unique de clients différents (basé sur phone ou clientName)
  const totalClients = useMemo(() => {
    const seen = new Set<string>()
    for (const order of orders) {
      const key = order.phone !== '—' ? order.phone : order.clientName
      if (key) seen.add(key)
    }
    return seen.size
  }, [orders])

  // --- Dernières commandes (5 plus récentes) ---
  const recentOrders = useMemo(() => orders.slice(0, 5), [orders])

  // --- Graphe d'évolution des ventes ---
  const chartData = useMemo(() => {
    const now = new Date()

    // Regroupe les ventes (commandes Livrée + Confirmée) par période
    const buckets = new Map<string, number>()

    for (const order of orders) {
      if (order.status !== 'Livrée' && order.status !== 'Confirmée') continue
      const d = new Date(order.date)
      if (isNaN(d.getTime())) continue

      let key: string
      let label: string

      switch (period) {
        case 'Par Heure': {
          key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${d.getHours()}`
          label = `${d.getHours()}h`
          break
        }
        case 'Par Jour': {
          key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
          label = d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
          break
        }
        case 'Par Mois': {
          key = `${d.getFullYear()}-${d.getMonth()}`
          label = d.toLocaleDateString('fr-FR', { month: 'short' })
          break
        }
        case 'Par Année': {
          key = `${d.getFullYear()}`
          label = `${d.getFullYear()}`
          break
        }
      }

      buckets.set(key, (buckets.get(key) || 0) + order.total)
    }

    // Construit les points du graphe (6 derniers mois par défaut, sinon selon la période)
    const points: { label: string; value: number }[] = []

    if (period === 'Par Mois') {
      // 6 derniers mois
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
        const key = `${d.getFullYear()}-${d.getMonth()}`
        const label = d.toLocaleDateString('fr-FR', { month: 'short' })
        points.push({ label, value: buckets.get(key) || 0 })
      }
    } else if (period === 'Par Année') {
      // 5 dernières années
      for (let i = 4; i >= 0; i--) {
        const year = now.getFullYear() - i
        const key = `${year}`
        points.push({ label: `${year}`, value: buckets.get(key) || 0 })
      }
    } else if (period === 'Par Jour') {
      // 7 derniers jours
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now)
        d.setDate(now.getDate() - i)
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
        const label = d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
        points.push({ label, value: buckets.get(key) || 0 })
      }
    } else {
      // Par Heure : 12 dernières heures
      for (let i = 11; i >= 0; i--) {
        const d = new Date(now)
        d.setHours(now.getHours() - i)
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${d.getHours()}`
        const label = `${d.getHours()}h`
        points.push({ label, value: buckets.get(key) || 0 })
      }
    }

    return points
  }, [orders, period])

  const STATS = [
    {
      label: 'Total Ventes',
      value: `${totalSales.toLocaleString('fr-DZ')} DA`,
      change: `${orders.length} commandes`,
      trend: 'up',
      icon: DollarSign,
      color: 'text-emerald-600',
      bg: 'bg-emerald-100',
    },
    {
      label: 'Commandes en attente',
      value: pendingOrders.toString(),
      change: `${pendingOrders} à traiter`,
      trend: pendingOrders > 0 ? 'up' : 'neutral',
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
    {
      label: 'Produits en stock',
      value: totalStock.toString(),
      change: `${totalStock} références`,
      trend: 'neutral',
      icon: Package,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
    {
      label: 'Clients',
      value: totalClients.toString(),
      change: `${totalClients} uniques`,
      trend: 'neutral',
      icon: Users,
      color: 'text-zinc-400',
      bg: 'bg-neutral-950',
    },
  ]

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Vue d'ensemble
          </h1>
          <p className="text-zinc-400 font-sans mt-1">
            Bienvenue sur votre tableau de bord d'administration.
          </p>
        </div>

        {/* Boutons d'action rapide */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button
            onClick={() => router.push('/admin/products/new')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-black hover:bg-zinc-200 text-sm font-semibold rounded-xl transition-colors min-h-[44px]"
          >
            <Plus className="w-4 h-4" />
            Ajouter un produit
          </button>
        </div>
      </motion.div>

      {ordersError ? (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {ordersError}
        </div>
      ) : null}

      {loading ? (
        <div className="mb-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 text-sm text-zinc-400">
          Chargement des données depuis Supabase...
        </div>
      ) : null}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {STATS.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 sm:p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
                </div>
                <span
                  className={`flex items-center gap-1 text-xs font-medium ${
                    stat.trend === 'up'
                      ? 'text-emerald-400'
                      : stat.trend === 'down'
                      ? 'text-red-400'
                      : 'text-zinc-500'
                  }`}
                >
                  {stat.trend === 'up' ? (
                    <ArrowUp className="w-3 h-3" />
                  ) : stat.trend === 'down' ? (
                    <ArrowDown className="w-3 h-3" />
                  ) : null}
                  {stat.change}
                </span>
              </div>
              <p className="text-xl sm:text-2xl font-display font-bold text-white mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-zinc-400 font-sans">{stat.label}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Dernières commandes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden"
      >
        <div className="p-5 sm:p-6 border-b border-zinc-800">
          <h2 className="text-lg sm:text-xl font-display font-semibold text-white">
            Dernières commandes
          </h2>
          <p className="text-sm text-zinc-400 font-sans mt-1">
            {orders.length} commande{orders.length > 1 ? 's' : ''} au total
          </p>
        </div>

        {recentOrders.length === 0 && !loading ? (
          <div className="p-12 text-center">
            <ShoppingCart className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-400 font-sans">Aucune commande pour le moment.</p>
          </div>
        ) : (
          <>
            {/* Tableau desktop */}
            <div className="hidden md:block overflow-x-auto">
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
                      Wilaya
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
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-zinc-900/40 transition-colors text-zinc-200">
                      <td className="px-6 py-4 text-sm font-mono text-white">
                        {order.id}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-300">
                        {order.clientName}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-300">
                        {order.wilaya}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-white">
                        {order.total.toLocaleString('fr-DZ')} DA
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                            STATUS_STYLES[order.status]
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-400">
                        {new Date(order.date).toLocaleDateString('fr-FR')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cartes mobile */}
            <div className="md:hidden divide-y divide-zinc-800/50">
              {recentOrders.map((order) => (
                <div key={order.id} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-mono text-white">{order.id}</span>
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                        STATUS_STYLES[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300 mb-1">
                    {order.clientName}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-400">
                      {order.wilaya} • {new Date(order.date).toLocaleDateString('fr-FR')}
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {order.total.toLocaleString('fr-DZ')} DA
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </motion.div>

      {/* Graphe d'évolution des ventes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 sm:p-6 mt-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-display font-semibold text-white">
              Évolution des ventes
            </h2>
            <p className="text-sm text-zinc-400 font-sans mt-1">
              {period === 'Par Mois' ? '6 derniers mois' : period === 'Par Jour' ? '7 derniers jours' : period === 'Par Année' ? '5 dernières années' : '12 dernières heures'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              aria-label="Actualiser les ventes"
              className="p-2 text-zinc-400 hover:text-emerald-400 hover:bg-zinc-800 rounded-lg transition-colors disabled:opacity-50 min-w-[40px] min-h-[40px] flex items-center justify-center"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as PeriodFilter)}
              className="bg-zinc-800 border border-zinc-700 text-white text-sm font-medium rounded-lg px-3 py-2 appearance-none cursor-pointer focus:border-emerald-500 focus:outline-none min-h-[40px]"
            >
              <option value="Par Heure">Par Heure</option>
              <option value="Par Jour">Par Jour</option>
              <option value="Par Mois">Par Mois</option>
              <option value="Par Année">Par Année</option>
            </select>
          </div>
        </div>

        {/* Graphe Recharts (données réelles Supabase) */}
        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40">
            <div className="w-8 h-8 border-2 border-zinc-700 border-t-emerald-500 rounded-full animate-spin" />
            <p className="text-sm text-zinc-500 font-sans">Chargement des ventes...</p>
          </div>
        ) : (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={60}
                />
                <Tooltip
                  formatter={(value) => `${Number(value).toLocaleString('fr-DZ')} DA`}
                  labelStyle={{ color: '#a1a1aa' }}
                  contentStyle={{
                    backgroundColor: '#18181b',
                    border: '1px solid #27272a',
                    borderRadius: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  name="Ventes"
                  stroke="#34d399"
                  strokeWidth={2}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </motion.div>
    </div>
  )
}