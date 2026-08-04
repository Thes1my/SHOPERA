'use client';

import { useState } from 'react'
import { motion } from 'framer-motion'
import { products } from '@/data/products'
import { Product } from '@/types/product'
import ProductCard from '@/components/ecommerce/ProductCard'
import FilterBar from '@/components/ecommerce/FilterBar'
import TrustBar from '@/components/ecommerce/TrustBar'

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('Tous')

  const filteredProducts =
    selectedCategory === 'Tous'
      ? products
      : products.filter((p) => p.category === selectedCategory)

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 sm:mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">Boutique</h1>
          <p className="text-gray-400 font-sans">
            {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} disponible
            {filteredProducts.length > 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 sm:mb-10"
        >
          <FilterBar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </motion.div>

        {/* Trust Bar - éléments de réassurance */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <TrustBar />
        </motion.div>

        {/* Products Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500 font-sans">
            Aucun produit trouvé dans cette catégorie.
          </div>
        )}
      </div>
    </div>
  )
}