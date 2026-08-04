export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  isFeatured: boolean
  variants?: {
    id: string
    size?: string
    color?: string
    colorHex?: string
    stock: number
    price?: number
  }[]
}

export interface CartItem {
  product: Product
  quantity: number
  selectedColor?: string
  selectedColorName?: string
  selectedSize?: string
}
