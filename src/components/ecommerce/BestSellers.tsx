'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Heart } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import { fetchVisibleProducts } from '@/lib/supabase/products'
import { normalizeProduct } from '@/lib/normalizeProduct'
import type { Product } from '@/types/product'

export default function BestSellers() {
  const { addToCart } = useCart()
  const [bestSellers, setBestSellers] = useState<Product[]>([])

  useEffect(() => {
    let isMounted = true

    async function loadBestSellers() {
      const products = await fetchVisibleProducts()
      if (!isMounted) return

      setBestSellers(products.map(normalizeProduct).slice(0, 4))
    }

    loadBestSellers()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-8 sm:mb-12"
      >
        <span className="text-sage-400 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase font-sans">
          Best Sellers
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-2 font-display">
          Nos Meilleures Ventes
        </h2>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        {bestSellers.map((product) => (
          <Link key={product.id} href={`/product/${product.id}`} className="block">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="group bg-white/[0.02] border border-white/[0.06] rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-white/[0.04]"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden bg-white/5">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </motion.div>
                {/* Heart icon on hover */}
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.1 }}
                  className="absolute top-3 right-3 p-2 bg-white/10 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <Heart className="w-4 h-4 text-gray-300 hover:text-red-400 transition-colors" />
                </motion.button>
              </div>

              {/* Info */}
              <div className="p-4 sm:p-5">
                <span className="text-xs text-sage-400 font-medium uppercase tracking-wider font-sans">
                  {product.category}
                </span>
                <h3 className="font-display font-semibold text-white text-base sm:text-lg mt-1 mb-2 line-clamp-1">
                  {product.name}
                </h3>
                {/* Static decorative stars */}
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-sage-500 text-sage-500"
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base sm:text-lg font-display font-bold text-white">
                    {product.price.toLocaleString('fr-DZ')} DA
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.preventDefault()
                      addToCart(product)
                    }}
                    className="text-xs font-medium text-sage-400 hover:text-sage-300 transition-colors font-sans"
                  >
                    + Ajouter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </section>
  )
}