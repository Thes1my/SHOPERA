'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Clock,
  CheckCircle2,
  Truck,
  Settings,
  LogOut,
  ShoppingBag,
  CreditCard,
} from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { formatPrice } from '@/lib/utils';

// ===== Page Profil / Tableau de bord client =====
// Affiche les détails du compte et l'historique des commandes (Mock Data)
// avec des badges colorés pour le statut des commandes.

// Données simulées de l'utilisateur
const mockUser = {
  name: 'Alex Martin',
  email: 'alex.martin@exemple.fr',
  phone: '+33 6 12 34 56 78',
  address: '15 Rue du Commerce, 75011 Paris',
  memberSince: 'Janvier 2024',
  totalOrders: 12,
  totalSpent: 3289.97,
};

// Données simulées des commandes avec statuts colorés
const mockOrders = [
  {
    id: 'CMD-2026-0042',
    date: '08 juillet 2026',
    items: ['Casque Audio Pro X', 'Souris Gaming UltraLight'],
    total: 379.98,
    status: 'En cours',
    statusColor: 'amber',
  },
  {
    id: 'CMD-2026-0038',
    date: '28 juin 2026',
    items: ['Écran 4K UltraWide 34"'],
    total: 699.0,
    status: 'Livré',
    statusColor: 'green',
  },
  {
    id: 'CMD-2026-0031',
    date: '15 juin 2026',
    items: ['Clavier Mécanique RGB', 'Webcam 4K Pro Stream'],
    total: 279.98,
    status: 'Livré',
    statusColor: 'green',
  },
  {
    id: 'CMD-2026-0025',
    date: '02 juin 2026',
    items: ['Montre Connectée Series 7'],
    total: 449.0,
    status: 'Expédié',
    statusColor: 'blue',
  },
  {
    id: 'CMD-2026-0019',
    date: '20 mai 2026',
    items: ['Enceinte Bluetooth Boom', 'Chargeur MagSafe 3-en-1'],
    total: 149.98,
    status: 'Livré',
    statusColor: 'green',
  },
  {
    id: 'CMD-2026-0012',
    date: '05 mai 2026',
    items: ['Casque Audio Pro X'],
    total: 299.99,
    status: 'Annulé',
    statusColor: 'red',
  },
];

// Configuration des couleurs de badges selon le statut
const statusConfig = {
  amber: {
    bg: 'bg-amber-500/15',
    text: 'text-amber-500',
    border: 'border-amber-500/30',
    icon: Clock,
  },
  green: {
    bg: 'bg-emerald-500/15',
    text: 'text-emerald-500',
    border: 'border-emerald-500/30',
    icon: CheckCircle2,
  },
  blue: {
    bg: 'bg-blue-500/15',
    text: 'text-blue-500',
    border: 'border-blue-500/30',
    icon: Truck,
  },
  red: {
    bg: 'bg-red-500/15',
    text: 'text-red-500',
    border: 'border-red-500/30',
    icon: Package,
  },
};

// Onglets du tableau de bord
const tabs = [
  { id: 'commandes', label: 'Mes commandes', icon: ShoppingBag },
  { id: 'compte', label: 'Détails du compte', icon: User },
];

export default function ProfilPage() {
  const [activeTab, setActiveTab] = useState('commandes');

  return (
    <SiteLayout>
      {/* ===== En-tête du profil ===== */}
      <motion.section
        className="relative overflow-hidden rounded-3xl glass-card mt-6 p-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          {/* Avatar */}
          <motion.div
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-accent shadow-xl shadow-primary/30"
            whileHover={{ scale: 1.05, rotate: 5 }}
          >
            <span className="text-3xl font-bold text-white">AM</span>
          </motion.div>

          {/* Infos principales */}
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {mockUser.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Membre depuis {mockUser.memberSince}
            </p>

            {/* Statistiques rapides */}
            <div className="mt-4 flex flex-wrap justify-center gap-4 sm:justify-start">
              <div className="rounded-xl glass-light px-4 py-2">
                <p className="text-lg font-bold text-foreground">
                  {mockUser.totalOrders}
                </p>
                <p className="text-xs text-muted-foreground">Commandes</p>
              </div>
              <div className="rounded-xl glass-light px-4 py-2">
                <p className="text-lg font-bold text-foreground">
                  {formatPrice(mockUser.totalSpent)}
                </p>
                <p className="text-xs text-muted-foreground">Total dépensé</p>
              </div>
            </div>
          </div>

          {/* Bouton de déconnexion */}
          <motion.button
            className="flex items-center gap-2 rounded-xl glass-light px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-destructive"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut className="h-4 w-4" />
            Déconnexion
          </motion.button>
        </div>
      </motion.section>

      {/* ===== Onglets de navigation ===== */}
      <div className="mt-8 flex gap-2">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              whileTap={{ scale: 0.97 }}
            >
              {active && (
                <motion.span
                  className="absolute inset-0 rounded-xl glass-card"
                  layoutId="tab-active"
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                />
              )}
              <tab.icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* ===== Contenu des onglets ===== */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {activeTab === 'commandes' ? (
            /* ===== Onglet : Mes commandes ===== */
            <motion.div
              key="commandes"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col gap-4">
                {mockOrders.map((order, i) => {
                  const config = statusConfig[order.statusColor];
                  return (
                    <motion.div
                      key={order.id}
                      className="overflow-hidden rounded-2xl glass-card"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      whileHover={{ y: -4 }}
                    >
                      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                        {/* Informations de la commande */}
                        <div className="flex items-start gap-4">
                          {/* Icône colis */}
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                            <Package className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-foreground">
                              {order.id}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {order.date}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {order.items.join(', ')}
                            </p>
                          </div>
                        </div>

                        {/* Statut + Prix */}
                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
                          {/* Badge de statut coloré */}
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${config.bg} ${config.text} ${config.border}`}
                          >
                            <config.icon className="h-3.5 w-3.5" />
                            {order.status}
                          </span>
                          <span className="text-lg font-bold text-foreground whitespace-nowrap">
                            {formatPrice(order.total)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            /* ===== Onglet : Détails du compte ===== */
            <motion.div
              key="compte"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* ===== Carte : Informations personnelles ===== */}
                <motion.div
                  className="rounded-2xl glass-card p-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-foreground">
                    <User className="h-5 w-5 text-primary" />
                    Informations personnelles
                  </h3>

                  <div className="flex flex-col gap-4">
                    {[
                      { icon: User, label: 'Nom', value: mockUser.name },
                      { icon: Mail, label: 'Email', value: mockUser.email },
                      { icon: Phone, label: 'Téléphone', value: mockUser.phone },
                      { icon: MapPin, label: 'Adresse', value: mockUser.address },
                    ].map((field, i) => (
                      <motion.div
                        key={field.label}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.05 }}
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15">
                          <field.icon className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                            {field.label}
                          </p>
                          <p className="text-sm font-semibold text-foreground">
                            {field.value}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bouton de modification */}
                  <motion.button
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl glass-light py-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Settings className="h-4 w-4" />
                    Modifier mes informations
                  </motion.button>
                </motion.div>

                {/* ===== Carte : Préférences et sécurité ===== */}
                <motion.div
                  className="rounded-2xl glass-card p-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-foreground">
                    <CreditCard className="h-5 w-5 text-primary" />
                    Préférences & Sécurité
                  </h3>

                  <div className="flex flex-col gap-4">
                    {[
                      { label: 'Notifications email', desc: 'Recevoir les offres et confirmations' },
                      { label: 'Authentification à deux facteurs', desc: 'Sécurité renforcée du compte' },
                      { label: 'Newsletter tech', desc: 'Actus et nouveautés produits' },
                    ].map((pref, i) => (
                      <motion.div
                        key={pref.label}
                        className="flex items-center justify-between rounded-xl glass-light p-4"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.05 }}
                      >
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {pref.label}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {pref.desc}
                          </p>
                        </div>
                        {/* Interrupteur stylisé (non fonctionnel — mock) */}
                        <div className="flex h-6 w-11 cursor-pointer items-center rounded-full bg-primary p-1">
                          <motion.div
                            className="h-4 w-4 rounded-full bg-white shadow"
                            layout
                            whileTap={{ scale: 0.9 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SiteLayout>
  );
}
