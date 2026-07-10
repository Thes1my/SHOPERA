'use client';

import { motion } from 'framer-motion';
import { ProductCard } from '@/components/product-card';

// ===== Grille de produits =====
// Affiche les produits dans une grille responsive avec animations au scroll.
export function ProductGrid({ products }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-lg font-medium text-muted-foreground">
          Aucun produit trouvé pour votre recherche.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
