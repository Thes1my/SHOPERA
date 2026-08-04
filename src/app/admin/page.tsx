'use client'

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
  Download,
  Users,
  Clock,
} from 'lucide-react'
import {
  mockOrders,
  mockUsers,
  salesData,
} from '@/data/mockData'
import { useProduct } from '@/context/ProductContext'

const STATUS_STYLES: Record<string, string> = {
  'En attente': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  'Confirmée': 'bg-neutral-950 text-white border-zinc-800',
  'Expédiée': 'bg-purple-100 text-purple-700 border-purple-200',
  'Livrée': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Annulée': 'bg-red-100 text-red-700 border-red-200',
}

export default function AdminDashboard() {
  const router = useRouter()
  const { products } = useProduct()
  // Calculs depuis les données mock
  const totalSales = mockOrders
    .filter((o) => o.status !== 'Annulée')
    .reduce((sum, o) => sum + o.total, 0)
  const pendingOrders = mockOrders.filter((o) => o.status === 'En attente').length
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
  const totalClients = mockUsers.length

  const recentOrders = mockOrders.slice(0, 5)

  const STATS = [
    {
      label: 'Total Ventes',
      value: `${totalSales.toLocaleString('fr-DZ')} DA`,
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-emerald-600',
      bg: 'bg-emerald-100',
    },
    {
      label: 'Commandes en attente',
      value: pendingOrders.toString(),
      change: '+3',
      trend: 'up',
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
    {
      label: 'Produits en stock',
      value: totalStock.toString(),
      change: '+8',
      trend: 'up',
      icon: Package,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
    {
      label: 'Clients',
      value: totalClients.toString(),
      change: '0%',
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
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 text-white hover:bg-zinc-700 text-sm font-medium rounded-xl border border-zinc-700 transition-colors min-h-[44px]">
            <Download className="w-4 h-4" />
            Exporter les données
          </button>
        </div>
      </motion.div>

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
            {mockOrders.length} commande{mockOrders.length > 1 ? 's' : ''} au total
          </p>
        </div>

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
                    {order.client.firstName} {order.client.lastName}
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
                {order.client.firstName} {order.client.lastName}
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
      </motion.div>

      {/* Mini graphique ventes (statique) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 sm:p-6 mt-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-display font-semibold text-white">
              Évolution des ventes
            </h2>
            <p className="text-sm text-zinc-400 font-sans mt-1">6 derniers mois</p>
          </div>
          <TrendingUp className="w-5 h-5 text-emerald-400" />
        </div>
        <div className="flex items-end justify-between gap-2 sm:gap-4 h-40">
          {salesData.map((data, index) => {
            const maxVentes = Math.max(...salesData.map((d) => d.ventes))
            const height = (data.ventes / maxVentes) * 100
            return (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex items-end justify-center h-full">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    className="w-full max-w-[40px] bg-gradient-to-t from-emerald-500/40 to-emerald-400 rounded-t-lg"
                  />
                </div>
                <span className="text-xs text-zinc-500 font-sans">{data.month}</span>
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}