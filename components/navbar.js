'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Search, ShoppingCart, Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { useCart } from '@/lib/cart-context';

// ===== Barre de navigation =====
// En-tête avec logo, barre de recherche, liens, icône panier et menu mobile.
// Tous les liens pointent vers les routes Next.js App Router correspondantes.
export function Navbar({ searchQuery, setSearchQuery }) {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Liens de navigation avec leurs routes associées
  const navLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'Produits', href: '/#produits' },
    { label: 'À propos', href: '/apropos' },
    { label: 'Contact', href: '/contact' },
  ];

  // Détermine si un lien correspond à la page courante (pour le style actif)
  function isActive(href) {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return pathname === '/';
    return pathname === href;
  }

  return (
    <>
      <motion.header
        className="sticky top-0 z-50 w-full"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="glass border-b border-border/40">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            {/* ===== Logo ===== */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <motion.div
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/30"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Cpu className="h-5 w-5 text-white" />
              </motion.div>
              <span className="text-xl font-bold tracking-tight text-gradient">
                TechStore
              </span>
            </Link>

            {/* ===== Barre de recherche (desktop) ===== */}
            <div className="relative hidden flex-1 max-w-md md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 w-full rounded-full border border-border/50 bg-background/50 pl-10 pr-4 text-sm outline-none backdrop-blur-md transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* ===== Liens de navigation (desktop) ===== */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-foreground ${
                      active ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  >
                    {link.label}
                    {/* Indicateur actif animé */}
                    {active && (
                      <motion.span
                        className="absolute inset-0 rounded-full bg-secondary"
                        layoutId="nav-active-desktop"
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* ===== Actions à droite ===== */}
            <div className="flex items-center gap-2">
              <ThemeToggle />

              {/* Icône panier avec badge */}
              <motion.button
                onClick={() => setIsCartOpen(true)}
                className="relative flex h-10 w-10 items-center justify-center rounded-full glass-light hover:scale-110 transition-transform duration-300"
                whileTap={{ scale: 0.9 }}
                aria-label="Ouvrir le panier"
              >
                <ShoppingCart className="h-5 w-5 text-foreground" />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-primary-foreground"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Bouton menu hamburger (mobile) */}
              <button
                onClick={() => setMobileOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full glass-light lg:hidden"
                aria-label="Ouvrir le menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* ===== Menu mobile coulissant ===== */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay sombre */}
            <motion.div
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Panneau coulissant depuis la droite */}
            <motion.div
              className="fixed right-0 top-0 z-50 h-full w-72 glass border-l border-border/40 p-6 lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-lg font-bold text-gradient">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full glass-light"
                  aria-label="Fermer le menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Barre de recherche mobile */}
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-10 w-full rounded-full border border-border/50 bg-background/50 pl-10 pr-4 text-sm outline-none focus:border-primary"
                />
              </div>

              {/* Liens mobile */}
              <nav className="flex flex-col gap-2">
                {navLinks.map((link, i) => {
                  const active = isActive(link.href);
                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                          active
                            ? 'bg-secondary text-foreground'
                            : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                        }`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
