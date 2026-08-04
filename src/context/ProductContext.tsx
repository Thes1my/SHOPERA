'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import { defaultProducts, type MockProduct } from '@/data/mockData'

interface ProductContextType {
  products: MockProduct[]
  addProduct: (product: MockProduct) => void
  updateProduct: (productId: string, updates: Partial<MockProduct>) => void
  deleteProduct: (productId: string) => void
}

const LOCAL_STORAGE_KEY = 'shopera-product-storage'

function loadProductsFromStorage(): MockProduct[] {
  if (typeof window === 'undefined') return defaultProducts
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!raw) return defaultProducts
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultProducts
  } catch {
    return defaultProducts
  }
}

function saveProductsToStorage(products: MockProduct[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(products))
  } catch {
    // localStorage peut être bloqué → on ignore silencieusement
  }
}

const ProductContext = createContext<ProductContextType | null>(null)

export function ProductProvider({ children }: { children: ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false)
  const [products, setProducts] = useState<MockProduct[]>(defaultProducts)

  // Hydratation depuis localStorage
  useEffect(() => {
    const persisted = loadProductsFromStorage()
    setProducts(persisted)
    setIsHydrated(true)
  }, [])

  // Persistance à chaque modification
  useEffect(() => {
    if (!isHydrated) return
    saveProductsToStorage(products)
  }, [products, isHydrated])

  const addProduct = useCallback((product: MockProduct) => {
    setProducts((prev) => [product, ...prev])
  }, [])

  const updateProduct = useCallback((productId: string, updates: Partial<MockProduct>) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId ? { ...product, ...updates } : product
      )
    )
  }, [])

  const deleteProduct = useCallback((productId: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId))
  }, [])

  const value: ProductContextType = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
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