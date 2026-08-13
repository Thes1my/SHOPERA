import { supabase } from './client'
import type { SupabaseProduct } from '@/types/supabase'

const PRODUCT_COLUMNS =
  'id, title, description, price, image_url, category, stock, is_featured, is_visible, reference, brand, created_at, updated_at'

export async function fetchProducts() {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Supabase fetchProducts error:', (error as any)?.message || error)
    return []
  }

  return (data ?? []) as SupabaseProduct[]
}

export async function fetchVisibleProducts() {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('is_visible', true)
    .order('created_at', { ascending: false })

  // Si la colonne is_visible n'existe pas encore, on renvoie tous les produits (fallback)
  if (error) {
    console.error('Supabase fetchVisibleProducts error, falling back to all products:', (error as any)?.message || error)
    return fetchProducts()
  }

  return (data ?? []) as SupabaseProduct[]
}

export async function fetchProductById(id: string) {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('id', id)
    .eq('is_visible', true)
    .single()

  if (error) {
    console.error('Supabase fetchProductById error', error)
    return null
  }

  return (data ?? null) as SupabaseProduct | null
}

export async function fetchRelatedProducts(category: string, excludeProductId: string) {
  if (!category) return []

  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('category', category)
    .eq('is_visible', true)
    .neq('id', excludeProductId)
    .order('created_at', { ascending: false })
    .limit(3)

  if (error) {
    console.error('Supabase fetchRelatedProducts error', error)
    return []
  }

  return (data ?? []) as SupabaseProduct[]
}

export async function searchProducts(query: string) {
  const sanitizedQuery = query.trim()
  if (!sanitizedQuery) return []

  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('is_visible', true)
    .or(
      `title.ilike.%${sanitizedQuery}%,category.ilike.%${sanitizedQuery}%,description.ilike.%${sanitizedQuery}%`
    )
    .limit(6)

  if (error) {
    console.error('Supabase searchProducts error', error)
    return []
  }

  return (data ?? []) as SupabaseProduct[]
}

export async function toggleProductVisibility(productId: string, currentStatus: boolean) {
  const newStatus = !currentStatus
  const { data, error } = await supabase
    .from('products')
    .update({ is_visible: newStatus })
    .eq('id', productId)
    .select()
    .maybeSingle()

  if (error) {
    console.error('Supabase toggleProductVisibility error:', (error as any)?.message || error)
    return null
  }

  // Gère proprement le cas où aucun produit n'a été modifié (productId invalide, etc.)
  if (!data) {
    console.warn(`Supabase toggleProductVisibility: no product updated for id "${productId}"`)
    return null
  }

  return data as SupabaseProduct
}

export async function createProduct(product: Omit<SupabaseProduct, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select()
    .single()

  if (error) {
    console.error('Supabase createProduct error:', (error as any)?.message || error)
    return null
  }

  return (data ?? null) as SupabaseProduct | null
}

export async function updateProduct(productId: string, updates: Partial<SupabaseProduct>) {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', productId)
    .select()
    .single()

  if (error) {
    console.error('Supabase updateProduct error:', (error as any)?.message || error)
    return null
  }

  return (data ?? null) as SupabaseProduct | null
}

export async function deleteProduct(productId: string) {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', productId)

  if (error) {
    console.error('Supabase deleteProduct error:', (error as any)?.message || error)
    return false
  }

  return true
}