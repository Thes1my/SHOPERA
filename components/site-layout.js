'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { CartDrawer } from '@/components/cart-drawer';

// ===== Layout de site partagé =====
// Enveloppe chaque page avec la Navbar, le Drawer du panier, le pied de page
// et une transition de page fluide via Framer Motion.
export function SiteLayout({ children }) {
  // La recherche est gérée ici pour la partager entre la Navbar et la page d'accueil
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <main className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* ===== Pied de page ===== */}
      <footer className="border-t border-border/40 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">
            © 2026 TechStore — Tous droits réservés. Conçu avec passion pour la
            technologie.
          </p>
        </div>
      </footer>

      {/* Drawer du panier (s'ouvre automatiquement à l'ajout) */}
      <CartDrawer />
    </motion.div>
  );
}
