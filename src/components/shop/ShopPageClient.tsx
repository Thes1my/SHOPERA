'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import type { Product } from '@/types/product'
import { normalizeProduct } from '@/lib/normalizeProduct'
import { fetchVisibleProducts } from '@/lib/supabase/products'
import ProductCard from '@/components/ecommerce/ProductCard'
import FilterBar from '@/components/ecommerce/FilterBar'
import TrustBar from '@/components/ecommerce/TrustBar'

export default function ShopPageClient() {
  const [products, setProducts] = useState<Product[]>([]) 
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    async function loadProducts() {
      const data = await fetchVisibleProducts()
      if (!mounted) return
      setProducts(data.map(normalizeProduct))
      setIsLoading(false)
    }

    loadProducts()

    return () => {
      mounted = false
    }
  }, [])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((product) => product.category || 'Autres')))
    return ['Tous', ...unique]
  }, [products])

  const filteredProducts = useMemo(
    () =>
      selectedCategory === 'Tous'
        ? products
        : products.filter((product) => product.category === selectedCategory),
    [products, selectedCategory]
  )

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 sm:mb-10"
        >
          <FilterBar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <TrustBar />
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {isLoading && (
          <div className="text-center py-20 text-gray-400 font-sans">
            Chargement des produits...
          </div>
        )}

        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500 font-sans">
            Aucun produit trouvé dans cette catégorie.
          </div>
        )}
      </div>
    </div>
  )
}
