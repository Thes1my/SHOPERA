'use client'

import { useEffect, useState, use } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Truck, Wallet, Phone, ArrowLeft, ShoppingCart, Zap, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types/product'
import { normalizeProduct } from '@/lib/normalizeProduct'
import { fetchProductById, fetchRelatedProducts } from '@/lib/supabase/products'
import { useCart } from '@/context/CartContext'
import { wilayas, getWilayaByCode } from '@/data/wilayas'
import Button from '@/components/ui/Button'
import ProductCard from '@/components/ecommerce/ProductCard'
import ContactButtons from '@/components/ecommerce/ContactButtons'

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  // ── Section 1 : Hooks (tous en haut, avant tout if / return) ─────────────
  const resolvedParams = use(params)
  const productId = resolvedParams.id
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const { addToCart, openCart } = useCart()
  const router = useRouter()

  const [quantity, setQuantity] = useState(1)
  const [selectedWilayaCode, setSelectedWilayaCode] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [showQuickCheckout, setShowQuickCheckout] = useState(false)
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: '',
    phone: '',
    wilaya: '',
    address: '',
  })

  useEffect(() => {
    let isMounted = true

    async function loadProduct() {
      const fetchedProduct = await fetchProductById(productId)
      if (!isMounted) return

      if (!fetchedProduct) {
        setProduct(null)
        setRelatedProducts([])
        setIsLoading(false)
        return
      }

      const normalizedProduct = normalizeProduct(fetchedProduct)
      setProduct(normalizedProduct)

      const related = await fetchRelatedProducts(normalizedProduct.category, normalizedProduct.id)
      if (!isMounted) return
      setRelatedProducts(related.map(normalizeProduct))
      setIsLoading(false)
    }

    loadProduct()

    return () => {
      isMounted = false
    }
  }, [productId])

  // ── Section 2 : Variables calculées (null-safe vs `product`) ─────────────
  const selectedWilaya = selectedWilayaCode ? getWilayaByCode(parseInt(selectedWilayaCode)) : null
  const shippingFee = selectedWilaya ? selectedWilaya.homeFee : 0

  // Compute unique colors and sizes from product variants (safe when variants absent)
  const uniqueColors: [string, string][] = product?.variants
    ? (() => {
        const map = new Map<string, string>()
        for (const v of product.variants!) {
          const hex = v.colorHex ?? v.color ?? ''
          const name = v.color ?? v.colorHex ?? ''
          if (hex) map.set(hex, name)
        }
        return Array.from(map.entries())
      })()
    : []

  const uniqueSizes: string[] = product?.variants
    ? (() => {
        const set = new Set<string>()
        for (const v of product.variants!) {
          if (v.size) set.add(v.size)
        }
        return Array.from(set)
      })()
    : []

  // ── Section 3 : Conditions de retour anticipé ────────────────────────────
  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20 text-white font-sans">Chargement du produit...</div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <h1 className="text-4xl font-display font-bold text-white mb-4">
              Produit introuvable
            </h1>
            <p className="text-gray-400 font-sans mb-8">
              Le produit que vous recherchez n&apos;existe pas ou a été supprimé.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-sage-500 text-white rounded-lg hover:bg-sage-600 transition-colors font-sans"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour à la boutique
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // ── Section 4 : Handlers & rendu principal ─────────────────────────────
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product, {
        selectedColor: selectedColor || undefined,
        selectedColorName: selectedColor ? uniqueColors.find(([hex]) => hex === selectedColor)?.[1] : undefined,
        selectedSize: selectedSize || undefined,
      })
    }
    openCart()
  }

  const handleBuyNow = () => {
    setShowQuickCheckout(true)
  }

  const handleQuickCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product, {
        selectedColor: selectedColor || undefined,
        selectedColorName: selectedColor ? uniqueColors.find(([hex]) => hex === selectedColor)?.[1] : undefined,
        selectedSize: selectedSize || undefined,
      })
    }
    setShowQuickCheckout(false)
    router.push('/checkout')
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors font-sans"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à la boutique
          </Link>
        </motion.div>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left Column - Gallery */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-neutral-900/50 border border-white/[0.06]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            {/* Badge */}
            <div className="absolute top-4 left-4">
              <span className="glass px-4 py-2 rounded-full text-xs font-medium text-sage-400 font-sans">
                Livraison Express 58 Wilayas
              </span>
            </div>
          </motion.div>

          {/* Right Column - Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col"
          >
            {/* Category */}
            <span className="text-xs text-sage-400 font-medium uppercase tracking-wider font-sans mb-3">
              {product.category}
            </span>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-white">
                {product.price.toLocaleString('fr-DZ')} DA
              </span>
              <p className="text-sm text-gray-400 font-sans mt-1">
                Paiement à la livraison
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-sage-500 text-sage-500" />
              ))}
              <span className="text-sm text-gray-400 font-sans ml-2">
                (4.8/5 - 124 avis)
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-300 font-sans leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Color Selector */}
            {uniqueColors.length > 0 && (
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-300 mb-3 font-sans">
                  Sélectionner la couleur
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  {uniqueColors.map(([hex, name]) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setSelectedColor(hex)}
                      className={`w-10 h-10 rounded-lg border-2 transition-all ${
                        selectedColor === hex
                          ? 'ring-2 ring-white scale-110 border-white'
                          : 'border-zinc-700 hover:border-zinc-500'
                      }`}
                      style={{ backgroundColor: hex }}
                      title={name}
                    />
                  ))}
                </div>
                {selectedColor && (
                  <p className="text-sm text-gray-400 mt-2 font-sans">
                    Couleur : {uniqueColors.find(([hex]) => hex === selectedColor)?.[1]}
                  </p>
                )}
              </div>
            )}

            {/* Size Selector */}
            {uniqueSizes.length > 0 && (
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-300 mb-3 font-sans">
                  Sélectionner la taille
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  {uniqueSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg border-2 transition-all min-w-[48px] ${
                        selectedSize === size
                          ? 'ring-2 ring-white scale-105 border-white bg-white/10'
                          : 'border-zinc-700 hover:border-zinc-500 bg-white/5'
                      }`}
                    >
                      <span className="text-sm font-medium text-white">{size}</span>
                    </button>
                  ))}
                </div>
                {selectedSize && (
                  <p className="text-sm text-gray-400 mt-2 font-sans">
                    Taille : {selectedSize}
                  </p>
                )}
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-300 mb-3 font-sans">
                Quantité
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center justify-center"
                >
                  -
                </button>
                <span className="text-xl font-display font-bold text-white w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button
                size="lg"
                onClick={handleAddToCart}
                className="flex-1"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Ajouter au panier
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={handleBuyNow}
                className="flex-1"
              >
                <Zap className="w-5 h-5 mr-2" />
                Acheter maintenant
              </Button>
            </div>

            {/* Contact Buttons - WhatsApp & Appel */}
            <ContactButtons productName={product.name} className="mb-8" />

            {/* Delivery Simulator */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-4 mb-8"
            >
              <label className="block text-sm font-medium text-gray-300 mb-2 font-sans">
                Simulateur de livraison
              </label>
              <select
                value={selectedWilayaCode}
                onChange={(e) => setSelectedWilayaCode(e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 transition-colors mb-3"
              >
                <option value="">Sélectionner Wilaya</option>
                {wilayas.map((wilaya) => (
                  <option key={wilaya.code} value={wilaya.code.toString()}>
                    {wilaya.name}
                  </option>
                ))}
              </select>
              <AnimatePresence mode="wait">
                {selectedWilaya && (
                  <motion.div
                    key={shippingFee}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-gray-400 font-sans">Livraison vers {selectedWilaya.name.split(' - ').pop() || selectedWilaya.name}</span>
                    <motion.span
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="text-sage-400 font-semibold"
                    >
                      {shippingFee.toLocaleString('fr-DZ')} DA
                    </motion.span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Trust Badges */}
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-sage-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white font-sans">
                    Livraison à domicile ou bureau
                  </p>
                  <p className="text-xs text-gray-400 font-sans">
                    Disponible dans les 58 Wilayas
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Wallet className="w-5 h-5 text-sage-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white font-sans">
                    Paiement cash à la livraison
                  </p>
                  <p className="text-xs text-gray-400 font-sans">
                    Payez en espèces à la réception
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sage-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white font-sans">
                    Confirmation par appel sous 24h
                  </p>
                  <p className="text-xs text-gray-400 font-sans">
                    Vérification avant expédition
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-sage-400 text-sm font-semibold tracking-[0.2em] uppercase font-sans">
                Related
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 font-display">
                Vous aimerez aussi
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Quick Checkout Modal */}
      <AnimatePresence>
        {showQuickCheckout && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQuickCheckout(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-50 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold text-white">
                  Commande Rapide
                </h2>
                <button
                  onClick={() => setShowQuickCheckout(false)}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleQuickCheckoutSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.fullName}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={checkoutForm.phone}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                    placeholder="0555 000 000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Wilaya *
                  </label>
                  <select
                    required
                    value={checkoutForm.wilaya}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, wilaya: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm appearance-none cursor-pointer"
                  >
                    <option value="">Sélectionner une wilaya</option>
                    {wilayas.map((wilaya) => (
                      <option key={wilaya.code} value={wilaya.name}>
                        {wilaya.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Adresse de livraison *
                  </label>
                  <textarea
                    required
                    value={checkoutForm.address}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm resize-none"
                    placeholder="Adresse complète..."
                  />
                </div>

                <div className="pt-4 border-t border-zinc-800">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-zinc-400">Total</span>
                    <span className="text-lg font-display font-bold text-white">
                      {product.price.toLocaleString('fr-DZ')} DA
                    </span>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                  >
                    Confirmer la commande - Paiement à la livraison
                  </Button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
