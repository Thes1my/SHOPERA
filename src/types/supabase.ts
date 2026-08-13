export interface SupabaseProfile {
  id: string
  full_name?: string
  email?: string
  role: "super_admin" | "admin" | "commercial" | "customer"
  created_at?: string
  updated_at?: string
}

export interface SupabaseProduct {
  id: string
  title: string
  description?: string
  price: number
  image_url?: string
  category?: string
  stock: number
  is_featured?: boolean
  is_visible?: boolean
  reference?: string
  brand?: string
  created_at?: string
  updated_at?: string
}

export interface SupabaseOrder {
  id: string
  profile_id: string
  status: "pending" | "paid" | "shipped" | "completed" | "cancelled"
  total: number
  placed_at?: string
  shipping_address?: string
  notes?: string
}

export interface SupabaseOrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  unit_price: number
  total_price: number
}