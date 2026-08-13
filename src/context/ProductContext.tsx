'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type { SupabaseProduct } from '@/types/supabase'
import {
  fetchProducts,
  toggleProductVisibility as supabaseToggleVisibility,
  createProduct as supabaseCreateProduct,
  updateProduct as supabaseUpdateProduct,
  deleteProduct as supabaseDeleteProduct,
} from '@/lib/supabase/products'

interface ProductContextType {
  products: SupabaseProduct[]
  isLoading: boolean
  addProduct: (product: Omit<SupabaseProduct, 'id' | 'created_at' | 'updated_at'>) => Promise<SupabaseProduct | null>
  updateProduct: (productId: string, updates: Partial<SupabaseProduct>) => Promise<SupabaseProduct | null>
  deleteProduct: (productId: string) => Promise<boolean>
  toggleVisibility: (productId: string, currentStatus: boolean) => Promise<SupabaseProduct | null>
  refreshProducts: () => Promise<void>
}

const ProductContext = createContext<ProductContextType | null>(null)

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<SupabaseProduct[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const refreshProducts = useCallback(async () => {
    setIsLoading(true)
    const data = await fetchProducts()
    setProducts(data)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    refreshProducts()
  }, [refreshProducts])

  const addProduct = useCallback(async (product: Omit<SupabaseProduct, 'id' | 'created_at' | 'updated_at'>) => {
    const created = await supabaseCreateProduct(product)
    if (created) {
      setProducts((prev) => [created, ...prev])
    }
    return created
  }, [])

  const updateProduct = useCallback(async (productId: string, updates: Partial<SupabaseProduct>) => {
    const updated = await supabaseUpdateProduct(productId, updates)
    if (updated) {
      setProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)))
    }
    return updated
  }, [])

  const deleteProduct = useCallback(async (productId: string) => {
    const success = await supabaseDeleteProduct(productId)
    if (success) {
      setProducts((prev) => prev.filter((p) => p.id !== productId))
    }
    return success
  }, [])

  const toggleVisibility = useCallback(async (productId: string, currentStatus: boolean) => {
    const updated = await supabaseToggleVisibility(productId, currentStatus)
    if (updated) {
      setProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)))
    }
    return updated
  }, [])

  const value: ProductContextType = {
    products,
    isLoading,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleVisibility,
    refreshProducts,
  }

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export function useProduct(): ProductContextType {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProduct must be used within a <ProductProvider />')
  }
  return context
}