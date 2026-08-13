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
  Loader2,
  RefreshCw,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import type { SupabaseProduct } from '@/types/supabase'
import { useProduct } from '@/context/ProductContext'

const CATEGORIES = ['Tous', 'Vêtements', 'Chaussures', 'Accessoires']

export default function AdminProductsPage() {
  const router = useRouter()
  const {
    products,
    isLoading,
    deleteProduct,
    updateProduct,
    toggleVisibility,
    refreshProducts,
  } = useProduct()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<SupabaseProduct | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [togglingIds, setTogglingIds] = useState<Set<string>>(new Set())

  // Filtrage des produits
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        (product.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.reference || '').toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory =
        selectedCategory === 'Tous' || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory, products])

  const handleAddProduct = () => {
    router.push('/admin/products/new')
  }

  const handleEditProduct = (product: SupabaseProduct) => {
    setEditingProduct(product)
    setSaveError(null)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingProduct(null)
    setSaveError(null)
  }

  /**
   * Enregistre les modifications du produit dans Supabase
   * via le context ProductContext (qui rafraîchit aussi le state local)
   */
  const handleSaveProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editingProduct) return

    const form = e.currentTarget
    const formData = new FormData(form)

    const name = String(formData.get('title') || '').trim()
    const reference = String(formData.get('reference') || '').trim()
    const category = String(formData.get('category') || '')
    const price = Number(formData.get('price')) || 0
    const stock = Number(formData.get('stock')) || 0
    const is_visible = formData.get('is_visible') === 'true'

    if (!name || price < 0 || stock < 0) {
      setSaveError('Veuillez remplir correctement les champs obligatoires.')
      return
    }

    setIsSaving(true)
    setSaveError(null)

    const updated = await updateProduct(editingProduct.id, {
      title: name,
      reference,
      category,
      price,
      stock,
      is_visible,
    })

    setIsSaving(false)

    if (updated) {
      // Le state local est déjà rafraîchi par le context ProductContext
      handleCloseModal()
    } else {
      setSaveError('Impossible d\'enregistrer les modifications. Réessayez.')
    }
  }

  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      await deleteProduct(productId)
    }
  }

  const handleToggleVisibility = async (product: SupabaseProduct) => {
    if (togglingIds.has(product.id)) return

    const currentStatus = product.is_visible ?? true
    setTogglingIds((prev) => new Set(prev).add(product.id))

    // Mise à jour optimiste de l'interface
    const updated = await toggleVisibility(product.id, currentStatus)
    if (!updated) {
      console.warn('Toggle visibility failed or column is_visible does not exist yet')
    }

    setTogglingIds((prev) => {
      const next = new Set(prev)
      next.delete(product.id)
      return next
    })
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
          onClick={() => refreshProducts()}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold rounded-xl transition-colors min-h-[44px] disabled:opacity-60"
          title="Recharger les données depuis Supabase"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          Actualiser
        </button>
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

      {/* Chargement */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-zinc-400 font-sans">
          <Loader2 className="w-8 h-8 animate-spin mb-4" />
          Chargement des produits...
        </div>
      ) : (
        /* Tableau des produits */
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
                {filteredProducts.map((product) => {
                  const isVisible = product.is_visible ?? true
                  const isToggling = togglingIds.has(product.id)
                  return (
                    <tr key={product.id} className="hover:bg-zinc-900/40 transition-colors text-zinc-200">
                      <td className="px-6 py-4">
                        {product.image_url ? (
                          <Image
                            src={product.image_url}
                            alt={product.title}
                            width={48}
                            height={48}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-zinc-500" />
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-white">
                        {product.title}
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-zinc-400">
                        {product.reference || '—'}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-300">
                        {product.category || '—'}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-white">
                        {product.price.toLocaleString('fr-DZ')} DA
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-sm font-medium ${product.stock <= 5 ? 'text-red-400' : 'text-zinc-300'}`}>
                          {product.stock}
                          {product.stock <= 5 && (
                            <span className="ml-1 text-xs text-red-400">(stock bas)</span>
                          )}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleVisibility(product)}
                          disabled={isToggling}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer disabled:opacity-60 ${
                            isVisible
                              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30'
                              : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700'
                          }`}
                          title="Cliquer pour inverser le statut"
                        >
                          {isToggling ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : isVisible ? (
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
                        </button>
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
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile/Tablet cards */}
          <div className="lg:hidden divide-y divide-zinc-800/50">
            {filteredProducts.map((product) => {
              const isVisible = product.is_visible ?? true
              const isToggling = togglingIds.has(product.id)
              return (
                <div key={product.id} className="p-4">
                  <div className="flex gap-3 mb-3">
                    {product.image_url ? (
                      <Image
                        src={product.image_url}
                        alt={product.title}
                        width={64}
                        height={64}
                        className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-zinc-800 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package className="w-6 h-6 text-zinc-500" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-white truncate">
                        {product.title}
                      </h3>
                      <p className="text-xs text-zinc-500 font-mono">{product.reference || '—'}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{product.category || '—'}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <button
                        onClick={() => handleToggleVisibility(product)}
                        disabled={isToggling}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border transition-all cursor-pointer disabled:opacity-60 ${
                          isVisible
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                            : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                        }`}
                        title="Cliquer pour inverser le statut"
                      >
                        {isToggling ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : isVisible ? 'Visible' : 'Masqué'}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-white">
                        {product.price.toLocaleString('fr-DZ')} DA
                      </span>
                      <span className={`text-sm font-medium ${product.stock <= 5 ? 'text-red-400' : 'text-zinc-300'}`}>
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
              )
            })}
          </div>

          {/* Empty state */}
          {filteredProducts.length === 0 && (
            <div className="p-12 text-center">
              <Package className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
              <p className="text-zinc-400 font-sans">Aucun produit trouvé.</p>
            </div>
          )}
        </motion.div>
      )}

      {/* Modal de modification */}
      <AnimatePresence>
        {isModalOpen && editingProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl relative my-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-display font-bold">
                    Modifier le produit
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5 font-mono">
                    {editingProduct.reference || editingProduct.title}
                  </p>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                  aria-label="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSaveProduct} className="space-y-4">
                {/* Nom du produit */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Nom du produit
                  </label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={editingProduct.title || ''}
                    placeholder="Ex: Hoodie Premium"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                    required
                  />
                </div>

                {/* Référence (SKU) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Référence (SKU)
                  </label>
                  <input
                    type="text"
                    name="reference"
                    defaultValue={editingProduct.reference || ''}
                    placeholder="Ex: HD-PRM-001"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm font-mono"
                    required
                  />
                </div>

                {/* Catégorie */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Catégorie
                  </label>
                  <select
                    name="category"
                    defaultValue={editingProduct.category || ''}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                    required
                  >
                    <option value="">Sélectionner...</option>
                    <option value="Vêtements">Vêtements</option>
                    <option value="Chaussures">Chaussures</option>
                    <option value="Accessoires">Accessoires</option>
                  </select>
                </div>

                {/* Prix + Stock */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Prix (DA)
                    </label>
                    <input
                      type="number"
                      name="price"
                      defaultValue={editingProduct.price || ''}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Stock
                    </label>
                    <input
                      type="number"
                      name="stock"
                      defaultValue={editingProduct.stock || ''}
                      placeholder="0"
                      min="0"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Statut de visibilité */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Statut de visibilité
                  </label>
                  <select
                    name="is_visible"
                    defaultValue={editingProduct.is_visible !== false ? 'true' : 'false'}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-sm"
                  >
                    <option value="true">Visible</option>
                    <option value="false">Masqué</option>
                  </select>
                  <p className="mt-1 text-xs text-gray-500">
                    {editingProduct.is_visible !== false
                      ? 'Ce produit est visible sur la boutique.'
                      : 'Ce produit est masqué sur la boutique.'}
                  </p>
                </div>

                {saveError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {saveError}
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    disabled={isSaving}
                    className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl transition-colors min-h-[44px] disabled:opacity-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-xl transition-colors min-h-[44px] disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Enregistrement...
                      </>
                    ) : (
                      'Enregistrer les modifications'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}