'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Package,
  Eye,
  EyeOff,
  Filter,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { type MockProduct } from '@/data/mockData'
import { useProduct } from '@/context/ProductContext'

const CATEGORIES = ['Tous', 'Vêtements', 'Chaussures', 'Accessoires']

export default function AdminProductsPage() {
  const router = useRouter()
  const { products, deleteProduct, updateProduct } = useProduct()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<MockProduct | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageError, setImageError] = useState<string | null>(null)
  const [sizeMode, setSizeMode] = useState<'single' | 'multiple'>('single')
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])

  // Filtrage des produits
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.reference.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory =
        selectedCategory === 'Tous' || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  const handleAddProduct = () => {
    router.push('/admin/products/new')
  }

  const handleEditProduct = (product: MockProduct) => {
    setEditingProduct(product)
    setIsModalOpen(true)
  }

  const handleDeleteProduct = (productId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      deleteProduct(productId)
    }
  }

  const handleImageUpload = (file: File) => {
    setImageError(null)

    // Validation taille 2 Mo
    if (file.size > 2 * 1024 * 1024) {
      setImageError('Image trop lourde ! La limite est de 2 Mo')
      return
    }

    // Preview temporaire
    const previewUrl = URL.createObjectURL(file)
    setImagePreview(previewUrl)
  }

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Gestion des Produits
          </h1>
          <p className="text-zinc-400 font-sans mt-1">
            {products.length} produit{products.length > 1 ? 's' : ''} au total
          </p>
        </div>
        <button
          onClick={handleAddProduct}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-black hover:bg-zinc-200 text-sm font-semibold rounded-xl transition-colors min-h-[44px]"
        >
          <Plus className="w-4 h-4" />
          Ajouter un produit
        </button>
      </motion.div>

      {/* Barre de recherche + filtre */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 sm:p-5 mb-6"
      >
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* Recherche */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par nom ou référence..."
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors placeholder:text-zinc-500 text-sm"
            />
          </div>

          {/* Filtre catégorie */}
          <div className="relative sm:w-56">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-colors text-sm appearance-none cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Tableau des produits */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden"
      >
        {/* Desktop table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/80">
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Image
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Nom
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Référence
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Catégorie
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Prix
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Stock
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Statut
                </th>
                <th className="text-right text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-900/40 transition-colors text-zinc-200">
                  <td className="px-6 py-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-white">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-zinc-400">
                    {product.reference}
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-300">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-white">
                    {product.price.toLocaleString('fr-DZ')} DA
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-sm font-medium ${
                        product.stock <= product.lowStockThreshold
                          ? 'text-red-400'
                          : 'text-zinc-300'
                      }`}
                    >
                      {product.stock}
                      {product.stock <= product.lowStockThreshold && (
                        <span className="ml-1 text-xs text-red-400">(stock bas)</span>
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${
                        product.visible
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                          : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                      }`}
                    >
                      {product.visible ? (
                        <>
                          <Eye className="w-3 h-3" />
                          Visible
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" />
                          Masqué
                        </>
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEditProduct(product)}
                        className="p-2 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                        aria-label="Modifier"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                        aria-label="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile/Tablet cards */}
        <div className="lg:hidden divide-y divide-zinc-800/50">
          {filteredProducts.map((product) => (
            <div key={product.id} className="p-4">
              <div className="flex gap-3 mb-3">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-white truncate">
                    {product.name}
                  </h3>
                  <p className="text-xs text-zinc-500 font-mono">{product.reference}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{product.category}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${
                      product.visible
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                    }`}
                  >
                    {product.visible ? 'Visible' : 'Masqué'}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-white">
                    {product.price.toLocaleString('fr-DZ')} DA
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      product.stock <= product.lowStockThreshold
                        ? 'text-red-400'
                        : 'text-zinc-300'
                    }`}
                  >
                    Stock: {product.stock}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEditProduct(product)}
                    className="p-2 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                    aria-label="Modifier"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(product.id)}
                    className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                    aria-label="Supprimer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredProducts.length === 0 && (
          <div className="p-12 text-center">
            <Package className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-400 font-sans">Aucun produit trouvé.</p>
          </div>
        )}
      </motion.div>

      {/* Modal Ajout/Édition */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl z-50"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white rounded-t-2xl z-10">
                <h2 className="text-xl font-display font-bold text-gray-900">
                  {editingProduct ? 'Modifier le produit' : 'Ajouter un produit'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                  aria-label="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (editingProduct) {
                    const form = e.currentTarget
                    const formData = new FormData(form)
                    updateProduct(editingProduct.id, {
                      name: (formData.get('name') as string) || editingProduct.name,
                      price: Number(formData.get('price')) || editingProduct.price,
                      stock: Number(formData.get('stock')) || editingProduct.stock,
                    })
                  }
                  setIsModalOpen(false)
                }}
                className="p-6 space-y-4"
              >
                {/* Nom + Référence */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Nom du produit
                    </label>
                    <input
                      type="text"
                      name="name"
                      defaultValue={editingProduct?.name || ''}
                      placeholder="Ex: Hoodie Premium"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Référence
                    </label>
                    <input
                      type="text"
                      defaultValue={editingProduct?.reference || ''}
                      placeholder="Ex: HD-PRM-001"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm font-mono"
                      required
                    />
                  </div>
                </div>

                {/* Catégorie + Marque */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Catégorie
                    </label>
                    <select
                      defaultValue={editingProduct?.category || ''}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                      required
                    >
                      <option value="">Sélectionner...</option>
                      <option value="Vêtements">Vêtements</option>
                      <option value="Chaussures">Chaussures</option>
                      <option value="Accessoires">Accessoires</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Marque
                    </label>
                    <input
                      type="text"
                      defaultValue={editingProduct?.brand || ''}
                      placeholder="Ex: SHOPERA Original"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* Prix + Stock */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Prix de vente (DA)
                    </label>
                    <input
                      type="number"
                      name="price"
                      defaultValue={editingProduct?.price || ''}
                      placeholder="0"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Prix d'achat (DA)
                    </label>
                    <input
                      type="number"
                      defaultValue={editingProduct?.purchasePrice || ''}
                      placeholder="0"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Stock
                    </label>
                    <input
                      type="number"
                      name="stock"
                      defaultValue={editingProduct?.stock || ''}
                      placeholder="0"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Description courte */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Description courte
                  </label>
                  <textarea
                    defaultValue={editingProduct?.shortDescription || ''}
                    placeholder="Description courte du produit..."
                    rows={2}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm resize-none"
                  />
                </div>

                {/* Upload Image */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Image du produit
                  </label>
                  <div
                    className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-emerald-500 transition-colors cursor-pointer"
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
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full max-h-64 object-contain mx-auto rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setImagePreview(null)
                            setImageError(null)
                          }}
                          className="text-xs text-red-600 hover:text-red-700 font-medium"
                        >
                          Supprimer l'image
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Package className="w-12 h-12 text-gray-400 mx-auto" />
                        <p className="text-sm text-gray-600">
                          Glissez-déposez une image ici, ou cliquez pour sélectionner
                        </p>
                        <p className="text-xs text-gray-400">PNG, JPG, WEBP - Max 2 Mo</p>
                      </div>
                    )}
                  </div>
                  {imageError && (
                    <p className="mt-2 text-xs text-red-600 font-medium">{imageError}</p>
                  )}
                </div>

                {/* Sélecteur de couleurs */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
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
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    ))}
                    <label className="relative w-10 h-10 rounded-lg border-2 border-dashed border-gray-300 hover:border-emerald-500 transition-colors cursor-pointer flex items-center justify-center">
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
                      <Plus className="w-4 h-4 text-gray-400" />
                    </label>
                  </div>
                  {selectedColors.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedColors.map((color) => (
                        <span
                          key={color}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200"
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-sm border border-gray-300"
                            style={{ backgroundColor: color }}
                          />
                          {color}
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedColors((prev) => prev.filter((c) => c !== color))
                            }
                            className="ml-1 text-gray-400 hover:text-red-600 transition-colors"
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">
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
                          : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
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
                          : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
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
                              : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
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
                      defaultChecked={editingProduct?.visible ?? true}
                      className="w-4 h-4 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-700">Produit visible sur la boutique</span>
                  </label>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false)
                      setImagePreview(null)
                      setImageError(null)
                      setSizeMode('single')
                      setSelectedSizes([])
                      setSelectedColors([])
                    }}
                    className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl transition-colors min-h-[44px]"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-xl transition-colors min-h-[44px]"
                  >
                    {editingProduct ? 'Enregistrer les modifications' : 'Créer le produit'}
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}