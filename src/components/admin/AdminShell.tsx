'use client'

import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  Users,
  Store,
  ChevronLeft,
  LogOut,
  MessageSquare,
  Wrench,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

const SIDEBAR_LINKS = [
  { href: '/admin', label: 'Vue d\'ensemble', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Produits', icon: Package },
  { href: '/admin/orders', label: 'Commandes', icon: ShoppingCart },
  { href: '/admin/contact', label: 'Messages', icon: MessageSquare },
  { href: '/admin/users', label: 'Utilisateurs', icon: Users },
  { href: '/admin/settings', label: 'Paramètres', icon: Settings },
]

export default function AdminShell({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated: isAdminAuthenticated, currentUser, logout } = useAuth()
  const isLoginPage = pathname === '/admin/login'

  // Protection : rediriger vers /admin/login si non authentifié
  useEffect(() => {
    if (!isLoginPage && !isAdminAuthenticated) {
      router.push('/admin/login')
    }
  }, [isLoginPage, isAdminAuthenticated, router])

  // Page de login : pas de sidebar, plein écran
  if (isLoginPage) {
    return <>{children}</>
  }

  // Si non authentifié et pas sur la page login, ne rien afficher (redirection en cours)
  if (!isAdminAuthenticated) {
    return null
  }

  // Masquer le lien Utilisateurs pour les commerciaux
  const visibleLinks = SIDEBAR_LINKS.filter((link) => {
    if (link.href === '/admin/users' && currentUser?.role === 'commercial') {
      return false
    }
    return true
  })

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900/80 border-r border-zinc-800 flex flex-col flex-shrink-0">
        {/* Logo Admin */}
        <div className="p-6 border-b border-zinc-800">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-wider text-zinc-100">
              SHOPERA
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono border border-emerald-500/30">
              ADMIN
            </span>
          </Link>
          {currentUser && (
            <div className="mt-3 text-xs text-zinc-500">
              Connecté : <span className="text-zinc-300 font-medium">{currentUser.name}</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {visibleLinks.map((link) => {
            const Icon = link.icon
            const isActive =
              link.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(link.href)

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-zinc-100 text-zinc-900 border border-zinc-200'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{link.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="admin-active-indicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-zinc-900"
                  />
                )}
              </Link>
            )
          })}

          {/* Mode Maintenance : visible uniquement pour le rôle super_admin */}
          {currentUser?.role === 'super_admin' && (
            <Link
              href="/super-admin"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname.startsWith('/super-admin')
                  ? 'bg-zinc-100 text-zinc-900 border border-zinc-200'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
              }`}
            >
              <Wrench className="w-5 h-5 flex-shrink-0" />
              <span>Mode Maintenance</span>
              {pathname.startsWith('/super-admin') && (
                <motion.div
                  layoutId="admin-active-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-zinc-900"
                />
              )}
            </Link>
          )}
        </nav>

        {/* Retour à la boutique + Déconnexion */}
        <div className="p-4 border-t border-zinc-800 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-zinc-800/60"
          >
            <ChevronLeft className="w-4 h-4" />
            <Store className="w-4 h-4" />
            <span>Boutique</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 transition-colors rounded-lg hover:bg-red-500/10"
          >
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  )
}
