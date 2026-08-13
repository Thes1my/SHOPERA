'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Package, Plus, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useProduct } from '@/context/ProductContext'

const CATEGORIES = ['Vêtements', 'Chaussures', 'Accessoires']

export default function NewProductPage() {
  const router = useRouter()
  const { addProduct } = useProduct()
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageError, setImageError] = useState<string | null>(null)
  const [sizeMode, setSizeMode] = useState<'single' | 'multiple'>('single')
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleImageUpload = (file: File) => {
    setImageError(null)

    if (file.size > 2 * 1024 * 1024) {
      setImageError('Image trop lourde ! La limite est de 2 Mo')
      return
    }

    const previewUrl = URL.createObjectURL(file)
    setImagePreview(previewUrl)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    const newProduct = {
      title: (formData.get('title') as string) || 'Nouveau produit',
      description: (formData.get('description') as string) || '',
      price: Number(formData.get('price')) || 0,
      category: (formData.get('category') as string) || 'Vêtements',
      brand: (formData.get('brand') as string) || 'SHOPERA Original',
      stock: Number(formData.get('stock')) || 0,
      image_url: imagePreview || 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200',
      reference: (formData.get('reference') as string) || `REF-${Date.now().toString(36).toUpperCase()}`,
      is_featured: false,
      is_visible: true,
    }

    await addProduct(newProduct)
    router.push('/admin/products')
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <div className="border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux produits
            </Link>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mt-4">
            Ajouter un produit
          </h1>
          <p className="text-zinc-400 font-sans mt-1">
            Remplissez les informations du nouveau produit
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nom + Référence */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Nom du produit
              </label>
              <input
                type="text"
                name="title"
                placeholder="Ex: Hoodie Premium"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Référence
              </label>
              <input
                type="text"
                name="reference"
                placeholder="Ex: HD-PRM-001"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm font-mono"
                required
              />
            </div>
          </div>

          {/* Catégorie + Marque */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Catégorie
              </label>
              <select
                name="category"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                required
              >
                <option value="">Sélectionner...</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Marque
              </label>
              <input
                type="text"
                name="brand"
                placeholder="Ex: SHOPERA Original"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
              />
            </div>
          </div>

          {/* Prix + Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Prix de vente (DA)
              </label>
              <input
                type="number"
                name="price"
                placeholder="0"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Prix d'achat (DA)
              </label>
              <input
                type="number"
                placeholder="0"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Stock
              </label>
              <input
                type="number"
                name="stock"
                placeholder="0"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm"
                required
              />
            </div>
          </div>

          {/* Description courte */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Description courte
            </label>
            <textarea
              name="description"
              placeholder="Description courte du produit..."
              rows={2}
              className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm resize-none"
            />
          </div>

          {/* Upload Image */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Image du produit
            </label>
            <div
              className="relative border-2 border-dashed border-zinc-800 rounded-xl p-6 text-center hover:border-zinc-600 transition-colors cursor-pointer"
              onDragOver={(e) => {
                e.preventDefault()
                e.stopPropagation()
              }}
              onDrop={(e) => {
                e.preventDefault()
                e.stopPropagation()
                const file = e.dataTransfer.files[0]
                if (file) handleImageUpload(file)
              }}
              onClick={() => document.getElementById('image-upload')?.click()}
            >
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleImageUpload(file)
                }}
              />
              {imagePreview ? (
                <div className="space-y-3">
                  <Image
                    src={imagePreview}
                    alt="Aperçu du produit"
                    width={600}
                    height={400}
                    unoptimized
                    className="w-full max-h-64 object-contain mx-auto rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setImagePreview(null)
                      setImageError(null)
                    }}
                    className="text-xs text-red-400 hover:text-red-300 font-medium"
                  >
                    Supprimer l'image
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Package className="w-12 h-12 text-zinc-600 mx-auto" />
                  <p className="text-sm text-zinc-400">
                    Glissez-déposez une image ici, ou cliquez pour sélectionner
                  </p>
                  <p className="text-xs text-zinc-500">PNG, JPG, WEBP - Max 2 Mo</p>
                </div>
              )}
            </div>
            {imageError && (
              <p className="mt-2 text-xs text-red-400 font-medium">{imageError}</p>
            )}
          </div>

          {/* Sélecteur de couleurs */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Couleurs disponibles
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {[
                { name: 'Noir', value: '#000000' },
                { name: 'Blanc', value: '#FFFFFF' },
                { name: 'Gris', value: '#6B7280' },
                { name: 'Rouge', value: '#EF4444' },
                { name: 'Bleu', value: '#3B82F6' },
                { name: 'Vert', value: '#10B981' },
                { name: 'Beige', value: '#D4A574' },
                { name: 'Marine', value: '#1E3A8A' },
              ].map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => {
                    setSelectedColors((prev) =>
                      prev.includes(color.value)
                        ? prev.filter((c) => c !== color.value)
                        : [...prev, color.value]
                    )
                  }}
                  className={`w-10 h-10 rounded-lg border-2 transition-all ${
                    selectedColors.includes(color.value)
                      ? 'border-emerald-500 ring-2 ring-emerald-500/20'
                      : 'border-zinc-800 hover:border-zinc-600'
                  }`}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                />
              ))}
              <label className="relative w-10 h-10 rounded-lg border-2 border-dashed border-zinc-800 hover:border-zinc-600 transition-colors cursor-pointer flex items-center justify-center">
                <input
                  type="color"
                  value="#000000"
                  onChange={(e) => {
                    const customColor = e.target.value
                    if (!selectedColors.includes(customColor)) {
                      setSelectedColors((prev) => [...prev, customColor])
                    }
                  }}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <Plus className="w-4 h-4 text-zinc-500" />
              </label>
            </div>
            {selectedColors.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedColors.map((color) => (
                  <span
                    key={color}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-900 text-zinc-300 border border-zinc-800"
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-sm border border-zinc-700"
                      style={{ backgroundColor: color }}
                    />
                    {color}
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedColors((prev) => prev.filter((c) => c !== color))
                      }
                      className="ml-1 text-zinc-500 hover:text-red-400 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Sélecteur de tailles */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Tailles disponibles
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              <button
                type="button"
                onClick={() => {
                  setSizeMode('single')
                  setSelectedSizes([])
                }}
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all min-h-[40px] ${
                  sizeMode === 'single'
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600'
                }`}
              >
                Taille Unique / Standard
              </button>
              <button
                type="button"
                onClick={() => setSizeMode('multiple')}
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all min-h-[40px] ${
                  sizeMode === 'multiple'
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600'
                }`}
              >
                Tailles Multiples
              </button>
            </div>
            {sizeMode === 'multiple' && (
              <div className="flex flex-wrap gap-2">
                {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSizes((prev) =>
                        prev.includes(size)
                          ? prev.filter((s) => s !== size)
                          : [...prev, size]
                      )
                    }}
                    className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all min-h-[40px] min-w-[48px] ${
                      selectedSizes.includes(size)
                        ? 'bg-emerald-500 text-white border-emerald-500'
                        : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Visibilité */}
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="is_visible"
                defaultChecked
                className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-emerald-500 focus:ring-emerald-500"
              />
              <span className="text-sm text-zinc-300">Produit visible sur la boutique</span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-zinc-800">
            <Link
              href="/admin/products"
              className="flex-1 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-sm font-medium rounded-xl transition-colors min-h-[44px] text-center"
            >
              Annuler
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium rounded-xl transition-colors min-h-[44px]"
            >
              {isSubmitting ? 'Création en cours...' : 'Créer le produit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}