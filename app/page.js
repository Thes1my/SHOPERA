'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, ShieldCheck, Truck } from 'lucide-react';
import { SplashScreen } from '@/components/splash-screen';
import { SiteLayout } from '@/components/site-layout';
import { ProductGrid } from '@/components/product-grid';
import { CategoryFilter } from '@/components/category-filter';
import { products } from '@/lib/products';

export default function HomePage() {
  // État de recherche et de filtre de catégorie
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tous');
  // Contrôle l'affichage du splash screen
  const [showSplash, setShowSplash] = useState(true);

  // Masque le splash après son animation
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Filtre les produits selon la recherche et la catégorie sélectionnée
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'Tous' || product.category === activeCategory;
      const matchesSearch =
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  // Caractéristiques mises en avant
  const features = [
    { icon: Truck, title: 'Livraison gratuite', desc: 'Dès 50€ d\'achat' },
    { icon: ShieldCheck, title: 'Garantie 2 ans', desc: 'Sur tous les produits' },
    { icon: TrendingUp, title: 'Meilleurs prix', desc: 'Prix garantis 30 jours' },
    { icon: Sparkles, title: 'Produits premium', desc: 'Sélection curatée' },
  ];

  return (
    <>
      {/* Écran de chargement premium */}
      {showSplash && <SplashScreen />}

      <SiteLayout>
        {/* ===== Section Hero ===== */}
        <section className="relative overflow-hidden rounded-3xl glass-card mt-6 p-8 sm:p-12 lg:p-16">
          {/* Décor lumineux en arrière-plan */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

          <motion.div
            className="relative z-10 max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full glass-light px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Nouvelle collection 2026
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              La technologie de{' '}
              <span className="text-gradient">demain</span>, dès aujourd'hui
            </h1>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">
              Découvrez notre sélection de produits tech haut de gamme :
              audio, wearables, périphériques et bien plus encore.
            </p>
          </motion.div>
        </section>

        {/* ===== Bandeau de caractéristiques ===== */}
        <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="flex items-center gap-3 rounded-2xl glass-card p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {feature.title}
                </p>
                <p className="text-xs text-muted-foreground">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </section>

        {/* ===== Section des produits (ancrage pour le lien "Produits") ===== */}
        <section id="produits" className="mt-12 scroll-mt-20">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Nos produits
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} disponible{filteredProducts.length > 1 ? 's' : ''}
              </p>
            </div>
            <CategoryFilter
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
          </div>

          <ProductGrid products={filteredProducts} />
        </section>
      </SiteLayout>
    </>
  );
}
