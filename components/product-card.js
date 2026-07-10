'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, Plus } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';

// ===== Carte produit =====
// Affiche l'image, le titre, la description et le prix.
// La carte entière est cliquable et redirige vers la page de détail du produit.
// Le bouton "Ajouter au panier" est isolé avec stopPropagation pour ne pas déclencher la navigation.
export function ProductCard({ product, index }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      className="group relative flex flex-col overflow-hidden rounded-2xl glass-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
    >
      {/* ===== Badge (si présent) ===== */}
      {product.badge && (
        <div className="absolute left-3 top-3 z-10">
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg">
            {product.badge}
          </span>
        </div>
      )}

      {/* ===== Lien englobant l'image et le titre ===== */}
      <Link href={`/produits/${product.id}`} className="flex flex-1 flex-col">
        {/* ===== Image du produit ===== */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {/* Overlay dégradé au survol */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        {/* ===== Contenu textuel ===== */}
        <div className="flex flex-1 flex-col p-5">
          {/* Catégorie + Note */}
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-medium text-muted-foreground">
                {product.rating}
              </span>
            </div>
          </div>

          {/* Titre */}
          <h3 className="mb-1.5 text-base font-bold leading-snug text-foreground">
            {product.title}
          </h3>

          {/* Description — tronquée avec ellipsis pour aligner toutes les cartes */}
          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* ===== Section inférieure unifiée ===== */}
          {/* flex-1 + mt-auto pousse cette section tout en bas, garantissant un alignement parfait */}
          <div className="mt-auto flex items-center justify-between gap-3">
            <span className="text-xl font-bold text-foreground whitespace-nowrap">
              {formatPrice(product.price)}
            </span>
          </div>
        </div>
      </Link>

      {/* ===== Bouton "Ajouter au panier" — isolé de la navigation ===== */}
      {/* stopPropagation empêche le clic de déclencher la navigation du Link parent */}
      <div className="px-5 pb-5">
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            addToCart(product);
          }}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 whitespace-nowrap transition-all hover:shadow-xl hover:shadow-primary/40"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">Ajouter au panier</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
