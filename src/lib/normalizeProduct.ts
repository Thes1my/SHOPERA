import type { MockProduct } from '@/data/mockData'
import type { Product } from '@/types/product'
import type { SupabaseProduct } from '@/types/supabase'

/**
 * Converts a MockProduct (rich admin data shape) or a SupabaseProduct into a simple Product
 * that the store, ProductCard, and cart can consume.
 * If the product is already a simple Product, it is returned as-is.
 */
export function normalizeProduct(product: Product | MockProduct | SupabaseProduct): Product {
  // Already a simple Product
  if ('image' in product && 'name' in product) {
    return product
  }

  // SupabaseProduct uses `title` and `image_url`
  if ('title' in product) {
    return {
      id: product.id,
      name: product.title,
      category: product.category ?? '',
      price: product.price,
      image: product.image_url ?? '',
      description: product.description ?? '',
      isFeatured: product.is_featured ?? false,
    }
  }

  // MockProduct fallback
  return {
    id: product.id,
    name: product.name,
    category: product.category ?? '',
    price: product.price,
    image: product.images?.[0] ?? '',
    description: product.shortDescription,
    isFeatured: false,
  }
}