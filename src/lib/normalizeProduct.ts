import { MockProduct } from '@/data/mockData'
import { Product } from '@/types/product'

/**
 * Converts a MockProduct (rich admin data shape) into a simple Product
 * that the store, ProductCard, and cart can consume.
 * If the product is already a simple Product, it is returned as-is.
 */
export function normalizeProduct(product: Product | MockProduct): Product {
  if ('image' in product) {
    return product
  }
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    image: product.images?.[0] ?? '',
    description: product.shortDescription,
    isFeatured: false,
  }
}
