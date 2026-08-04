'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Store,
  Truck,
  Bell,
  Save,
  Search,
  Wrench,
  Mail,
  Phone,
  DollarSign,
} from 'lucide-react'
import { wilayas } from '@/data/wilayas'
import { useAuth } from '@/context/AuthContext'

export default function AdminSettingsPage() {
  const { maintenanceMode, toggleMaintenanceMode, currentUser } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(true)
  const [orderAlerts, setOrderAlerts] = useState(true)

  // Paramètres boutique
  const [shopName, setShopName] = useState('SHOPERA')
  const [shopPhone, setShopPhone] = useState('0555 000 000')
  const [shopEmail, setShopEmail] = useState('contact@shopera.dz')
  const [shopCurrency, setShopCurrency] = useState('DZD')

  // Filtrage des wilayas
  const filteredWilayas = wilayas.filter((w) =>
    w.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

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
            Paramètres
          </h1>
          <p className="text-zinc-400 font-sans mt-1">
            Configurez votre boutique et vos options de livraison.
          </p>
        </div>
        <button
          onClick={() => console.log('Sauvegarder')}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-xl transition-colors min-h-[44px]"
        >
          <Save className="w-4 h-4" />
          Sauvegarder
        </button>
      </motion.div>

      {/* Paramètres de la boutique */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 sm:p-6 mb-6"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 bg-neutral-900/40 rounded-xl">
            <Store className="w-5 h-5 text-zinc-300" />
          </div>
          <div>
            <h2 className="text-lg font-display font-semibold text-white">
              Paramètres de la boutique
            </h2>
            <p className="text-sm text-zinc-400">Informations générales de votre boutique</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Nom */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Nom de la boutique
            </label>
            <div className="relative">
              <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
              />
            </div>
          </div>

          {/* Devise */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Devise
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={shopCurrency}
                onChange={(e) => setShopCurrency(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm appearance-none cursor-pointer"
              >
                <option value="DZD">DZD — Dinar Algérien</option>
                <option value="EUR">EUR — Euro</option>
                <option value="USD">USD — Dollar US</option>
              </select>
            </div>
          </div>

          {/* Téléphone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Téléphone
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="tel"
                value={shopPhone}
                onChange={(e) => setShopPhone(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Email de contact
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email"
                value={shopEmail}
                onChange={(e) => setShopEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Frais de livraison par Wilaya */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden mb-6"
      >
        <div className="flex items-center gap-3 p-5 sm:p-6 border-b border-zinc-800">
          <div className="p-2.5 bg-purple-500/20 rounded-xl">
            <Truck className="w-5 h-5 text-purple-400" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-display font-semibold text-white">
              Frais de livraison par Wilaya
            </h2>
            <p className="text-sm text-zinc-400">
              {wilayas.length} wilayas configurées
            </p>
          </div>
        </div>

        {/* Recherche */}
        <div className="p-4 border-b border-zinc-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une wilaya..."
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm placeholder:text-zinc-500"
            />
          </div>
        </div>

        {/* Tableau desktop */}
        <div className="hidden md:block overflow-x-auto max-h-96">
          <table className="w-full">
            <thead className="sticky top-0 bg-zinc-900">
              <tr className="border-b border-zinc-800">
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Code
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Wilaya
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Livraison Domicile (DA)
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Stop Desk (DA)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filteredWilayas.map((wilaya) => (
                <tr key={wilaya.code} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="px-6 py-3 text-sm font-mono text-zinc-400">
                    {String(wilaya.code).padStart(2, '0')}
                  </td>
                  <td className="px-6 py-3 text-sm font-medium text-white">
                    {wilaya.name}
                  </td>
                  <td className="px-6 py-3">
                    <input
                      type="number"
                      defaultValue={wilaya.homeFee}
                      className="w-24 px-3 py-1.5 bg-zinc-800 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                    />
                  </td>
                  <td className="px-6 py-3">
                    <input
                      type="number"
                      defaultValue={wilaya.deskFee}
                      className="w-24 px-3 py-1.5 bg-zinc-800 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cartes mobile */}
        <div className="md:hidden max-h-96 overflow-y-auto divide-y divide-zinc-800/50">
          {filteredWilayas.map((wilaya) => (
            <div key={wilaya.code} className="p-4">
              <p className="text-sm font-medium text-white mb-2">{wilaya.name}</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-zinc-400">Domicile (DA)</label>
                  <input
                    type="number"
                    defaultValue={wilaya.homeFee}
                    className="w-full mt-1 px-3 py-1.5 bg-zinc-800 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Stop Desk (DA)</label>
                  <input
                    type="number"
                    defaultValue={wilaya.deskFee}
                    className="w-full mt-1 px-3 py-1.5 bg-zinc-800 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Options générales */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 sm:p-6"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 bg-orange-500/20 rounded-xl">
            <Bell className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <h2 className="text-lg font-display font-semibold text-white">
              Options générales
            </h2>
            <p className="text-sm text-zinc-400">Préférences et notifications</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Mode maintenance - uniquement pour superadmin */}
          {currentUser?.role === 'superadmin' && (
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/20 rounded-lg">
                  <Wrench className="w-4 h-4 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Mode maintenance</p>
                  <p className="text-xs text-zinc-400">
                    Bloque l'accès à la boutique pour les visiteurs
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={maintenanceMode}
                  onChange={toggleMaintenanceMode}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
              </label>
            </div>
          )}

          {/* Notifications email */}
          <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-neutral-900/40 rounded-lg">
                <Mail className="w-4 h-4 text-zinc-300" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Notifications par email</p>
                <p className="text-xs text-zinc-400">
                  Recevoir un email pour chaque nouvelle commande
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>

          {/* Notifications SMS */}
          <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Phone className="w-4 h-4 text-purple-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Notifications par SMS</p>
                <p className="text-xs text-zinc-400">
                  Recevoir un SMS pour chaque nouvelle commande
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={smsNotifications}
                onChange={(e) => setSmsNotifications(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>

          {/* Alertes de commande */}
          <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/20 rounded-lg">
                <Bell className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Alertes de commande</p>
                <p className="text-xs text-zinc-400">
                  Afficher une notification pour les nouvelles commandes
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={orderAlerts}
                onChange={(e) => setOrderAlerts(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>
        </div>
      </motion.div>
    </div>
  )
}