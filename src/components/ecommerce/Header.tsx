'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingBag, X, Menu } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter, usePathname } from 'next/navigation'
import { useCart } from '@/context/CartContext'
import { searchProducts } from '@/lib/supabase/products'
import { normalizeProduct } from '@/lib/normalizeProduct'
import type { Product } from '@/types/product'

const NAV_LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/shop', label: 'Boutique' },
  { href: '/about', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [isMounted, setIsMounted] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const pathname = usePathname()
  const { openCart, itemCount } = useCart()
  const isAdminPage = pathname?.startsWith('/admin') || pathname?.startsWith('/super-admin')

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    const query = searchQuery.trim()
    if (!query) {
      setSearchResults([])
      return
    }

    const timer = window.setTimeout(async () => {
      const results = await searchProducts(query)
      setSearchResults(results.map(normalizeProduct))
    }, 250)

    return () => {
      window.clearTimeout(timer)
    }
  }, [searchQuery])

  const filteredProducts = searchResults

  // Fermer avec Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false)
        setSearchQuery('')
        setIsMobileMenuOpen(false)
      }
    }
    if (isSearchOpen || isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape)
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isSearchOpen, isMobileMenuOpen])

  // Détecter les clics à l'extérieur (recherche)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false)
        setSearchQuery('')
      }
    }
    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isSearchOpen])

  // Détecter les clics à l'extérieur (menu mobile)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false)
      }
    }
    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMobileMenuOpen])

  // Bloquer le scroll quand le menu mobile est ouvert
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false)
    router.push(href)
  }

  // --- ADMIN HEADER ---
  if (isAdminPage) {
    if (!isMounted) {
      return null
    }

    return (
      <header className="w-full bg-neutral-900 border-b border-neutral-800 px-4 md:px-8 py-4 flex items-center justify-between z-50">
        <Link className="text-xl font-bold tracking-wider text-white flex items-center gap-2" href="/admin">
          SHOPERA
          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono border border-emerald-500/30">
            ADMIN
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 transition-all shadow-sm"
        >
          <span className="hidden sm:inline">Voir la boutique</span>
        </Link>
      </header>
    )
  }

  // --- CLIENT HEADER ---
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Menu Burger - Mobile uniquement */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex md:hidden p-2 hover:bg-zinc-800 rounded-lg transition-colors min-w-[44px] min-h-[44px] items-center justify-center"
              aria-label="Menu de navigation"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-zinc-400" />
              ) : (
                <Menu className="w-5 h-5 text-zinc-400" />
              )}
            </motion.button>

            {/* Logo - Centré */}
            <Link href="/" className="flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2">
              <span className="text-2xl font-bold tracking-[0.2em] text-zinc-100">
                SHOPERA
              </span>
            </Link>

            {/* Navigation Centrée - Desktop uniquement */}
            <nav className={`hidden md:flex items-center gap-8 transition-all duration-300 ${isSearchOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-xs font-semibold tracking-widest uppercase text-zinc-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Barre de recherche intégrée */}
            <div ref={searchRef} className="hidden md:flex flex-1 max-w-xl mx-8">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="w-full"
                  >
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Rechercher un produit, une catégorie..."
                        autoFocus
                        className="w-full pl-9 pr-8 py-1.5 bg-zinc-900 border border-zinc-800 text-white placeholder:text-zinc-500 focus:border-zinc-600 rounded-full text-xs transition-colors"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery('')}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 hover:bg-zinc-800 rounded-full transition-colors"
                        >
                          <X className="w-3.5 h-3.5 text-zinc-500" />
                        </button>
                      )}
                    </div>

                    {/* Résultats de recherche */}
                    {searchQuery && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-zinc-900 border border-zinc-800 shadow-2xl overflow-hidden rounded-xl"
                      >
                        <div className="max-h-96 overflow-y-auto p-2">
                          {filteredProducts.length > 0 ? (
                            <div className="space-y-1">
                              {filteredProducts.map((product) => (
                                <motion.div
                                  key={product.id}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  onClick={() => {
                                    router.push(`/product/${product.id}`)
                                    setIsSearchOpen(false)
                                    setSearchQuery('')
                                  }}
                                  className="flex items-center gap-3 p-3 hover:bg-zinc-800/50 rounded-lg cursor-pointer transition-colors"
                                >
                                  <Image
                                    src={product.image}
                                    alt={product.name}
                                    width={48}
                                    height={48}
                                    className="w-12 h-12 object-cover"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <h4 className="text-zinc-100 text-sm font-medium truncate">
                                      {product.name}
                                    </h4>
                                    <p className="text-xs text-zinc-400">
                                      {product.category}
                                    </p>
                                    <p className="text-zinc-300 font-semibold text-sm mt-0.5">
                                      {product.price.toLocaleString('fr-DZ')} DA
                                    </p>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-center text-zinc-500 py-6">
                              Aucun produit trouvé pour "{searchQuery}"
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Icônes (recherche mobile + panier) */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Bouton recherche */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="flex p-2 hover:bg-zinc-800 rounded-lg transition-colors min-w-[44px] min-h-[44px] items-center justify-center"
                aria-label="Rechercher"
              >
                <Search className="w-5 h-5 text-zinc-400" />
              </motion.button>

              {/* Panier */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={openCart}
                className="relative p-2 hover:bg-zinc-800 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Panier"
              >
                <ShoppingBag className="w-5 h-5 text-zinc-400" />
                {isMounted && itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </motion.button>

            </div>
          </div>
        </div>
      </header>

      {/* Barre de recherche mobile (pleine largeur) */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed left-0 right-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80 px-4 py-3 md:hidden"
            style={{ top: '64px' }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit..."
                autoFocus
                className="w-full pl-10 pr-9 py-2.5 bg-zinc-900 border border-zinc-800 text-white placeholder:text-zinc-500 focus:border-zinc-600 rounded-full text-sm transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 hover:bg-zinc-800 rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>
            {/* Résultats mobiles */}
            {searchQuery && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-2 max-h-80 overflow-y-auto"
              >
                {filteredProducts.length > 0 ? (
                  <div className="space-y-1">
                    {filteredProducts.map((product) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => {
                          router.push(`/product/${product.id}`)
                          setIsSearchOpen(false)
                          setSearchQuery('')
                        }}
                className="flex items-center gap-3 p-3 hover:bg-zinc-800/50 rounded-lg cursor-pointer transition-colors"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={48}
                          height={48}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div className="flex-1 min-w-0">
                  <h4 className="text-zinc-100 text-sm font-medium truncate">
                    {product.name}
                  </h4>
                  <p className="text-xs text-zinc-400">{product.category}</p>
                  <p className="text-zinc-300 font-semibold text-sm mt-0.5">
                    {product.price.toLocaleString('fr-DZ')} DA
                  </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-zinc-500 py-4">
                    Aucun produit trouvé pour "{searchQuery}"
                  </p>
                )}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Menu latéral mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
            />

            {/* Drawer */}
            <motion.div
              ref={mobileMenuRef}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 bottom-0 w-72 max-w-[80vw] bg-zinc-950 border-r border-zinc-800/80 z-50 md:hidden flex flex-col"
              style={{ top: '64px' }}
            >
              <nav className="flex-1 py-6 px-4 space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href
                  return (
                    <button
                      key={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors min-h-[48px] ${
                        isActive
                          ? 'bg-zinc-100 text-zinc-900'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                      }`}
                    >
                      {link.label}
                    </button>
                  )
                })}
              </nav>

              {/* Footer du menu mobile */}
              <div className="p-4 border-t border-zinc-800/80">
                <p className="text-xs text-zinc-500 text-center">
                  Livraison 58 Wilayas • Paiement à la livraison
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}