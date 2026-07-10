'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Check,
  Truck,
  ShieldCheck,
  RotateCcw,
  Plus,
  Minus,
} from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { getProductById, products } from '@/lib/products';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';

// ===== Page de détail d'un produit (route dynamique) =====
// Récupère l'identifiant depuis params.id et affiche les détails du produit.
// Mise en page 2 colonnes (desktop) / 1 colonne empilée (mobile).

export default function ProductDetailPage({ params }) {
  const router = useRouter();
  // Récupère le produit correspondant à l'ID de l'URL
  const product = getProductById(params.id);

  // État pour la galerie d'images (image principale sélectionnée)
  const [activeImage, setActiveImage] = useState(0);
  // État pour la quantité sélectionnée
  const [quantity, setQuantity] = useState(1);
  // Indique si le produit a été ajouté au panier (feedback visuel)
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();

  // Si le produit n'existe pas, affiche un message d'erreur
  if (!product) {
    return (
      <SiteLayout>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-2xl font-bold text-foreground">Produit introuvable</p>
          <p className="mt-2 text-muted-foreground">
            Le produit que vous recherchez n'existe pas ou a été retiré.
          </p>
          <Link
            href="/#produits"
            className="mt-6 flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux produits
          </Link>
        </div>
      </SiteLayout>
    );
  }

  // Produits similaires (même catégorie, excluant le produit courant)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Gère l'ajout au panier avec feedback visuel
  function handleAddToCart() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  // Caractéristiques de réassurance
  const reassurance = [
    { icon: Truck, label: 'Livraison gratuite', desc: 'Dès 50€ d\'achat' },
    { icon: ShieldCheck, label: 'Garantie 2 ans', desc: 'Sur tous les produits' },
    { icon: RotateCcw, label: 'Retour 30 jours', desc: 'Remboursement garanti' },
  ];

  return (
    <SiteLayout>
      {/* ===== Bouton Retour aux produits ===== */}
      <motion.div
        className="mt-6"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link
          href="/#produits"
          className="group inline-flex items-center gap-2 rounded-full glass-light px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {/* Flèche animée au survol */}
          <motion.span
            className="inline-flex"
            whileHover={{ x: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </motion.span>
          Retour aux produits
        </Link>
      </motion.div>

      {/* ===== Mise en page principale : 2 colonnes (desktop) / 1 colonne (mobile) ===== */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* ===== Colonne gauche : Image + Galerie de miniatures ===== */}
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Grande image du produit avec effet de zoom au survol */}
          <div className="group relative overflow-hidden rounded-3xl glass-card">
            <div className="relative aspect-square overflow-hidden bg-muted">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={product.gallery[activeImage]}
                  alt={product.title}
                  className="h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>
              {/* Effet de zoom léger au survol */}
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
            </div>

            {/* Badge en haut à gauche */}
            {product.badge && (
              <div className="absolute left-4 top-4">
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg">
                  {product.badge}
                </span>
              </div>
            )}
          </div>

          {/* Galerie de miniatures */}
          <div className="grid grid-cols-4 gap-3">
            {product.gallery.map((img, i) => (
              <motion.button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all ${
                  activeImage === i
                    ? 'border-primary shadow-lg shadow-primary/25'
                    : 'border-border/40 opacity-60 hover:opacity-100'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={img}
                  alt={`${product.title} — vue ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ===== Colonne droite : Détails du produit ===== */}
        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        >
          {/* Catégorie + Note */}
          <div className="mb-3 flex items-center gap-3">
            <span className="rounded-full glass-light px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-foreground">
                {product.rating}
              </span>
              <span className="text-sm text-muted-foreground">/ 5</span>
            </div>
          </div>

          {/* Titre du produit */}
          <motion.h1
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {product.title}
          </motion.h1>

          {/* Prix bien visible */}
          <motion.div
            className="mt-4 flex items-baseline gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <span className="text-4xl font-bold text-gradient">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm text-muted-foreground">TTC</span>
          </motion.div>

          {/* Description détaillée */}
          <motion.p
            className="mt-5 text-base leading-relaxed text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {product.longDescription}
          </motion.p>

          {/* ===== Caractéristiques techniques ===== */}
          <motion.div
            className="mt-6 rounded-2xl glass-card p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-foreground">
              Caractéristiques techniques
            </h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {Object.entries(product.specs).map(([key, value], i) => (
                <motion.div
                  key={key}
                  className="flex items-center justify-between rounded-lg px-3 py-2 even:bg-muted/30"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.05 }}
                >
                  <span className="text-xs font-medium text-muted-foreground">
                    {key}
                  </span>
                  <span className="text-xs font-semibold text-foreground whitespace-nowrap">
                    {value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ===== Contrôles de quantité + Bouton Ajouter au panier ===== */}
          <motion.div
            className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            {/* Sélecteur de quantité */}
            <div className="flex items-center gap-3 rounded-xl glass-light p-1">
              <motion.button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-secondary"
                whileTap={{ scale: 0.9 }}
                aria-label="Diminuer la quantité"
              >
                <Minus className="h-4 w-4" />
              </motion.button>
              <span className="min-w-8 text-center text-lg font-bold text-foreground">
                {quantity}
              </span>
              <motion.button
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-secondary"
                whileTap={{ scale: 0.9 }}
                aria-label="Augmenter la quantité"
              >
                <Plus className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Gros bouton "Ajouter au panier" animé — fait poper le panier au clic */}
            <motion.button
              onClick={handleAddToCart}
              className="relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-primary to-accent py-4 text-base font-bold text-primary-foreground shadow-xl shadow-primary/30"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <AnimatePresence mode="wait">
                {added ? (
                  <motion.span
                    key="added"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                  >
                    <Check className="h-5 w-5" />
                    Ajouté au panier !
                  </motion.span>
                ) : (
                  <motion.span
                    key="default"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Ajouter au panier
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>

          {/* ===== Bandeau de réassurance ===== */}
          <motion.div
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            {reassurance.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-xl glass-light p-3"
              >
                <item.icon className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ===== Section : Produits similaires ===== */}
      {relatedProducts.length > 0 && (
        <motion.section
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
            Produits similaires
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {relatedProducts.map((rp, i) => (
              <motion.div
                key={rp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link href={`/produits/${rp.id}`} className="group block">
                  <div className="overflow-hidden rounded-2xl glass-card">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <img
                        src={rp.image}
                        alt={rp.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="truncate text-sm font-bold text-foreground">
                        {rp.title}
                      </h3>
                      <p className="mt-1 text-sm font-bold text-primary">
                        {formatPrice(rp.price)}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}
    </SiteLayout>
  );
}
