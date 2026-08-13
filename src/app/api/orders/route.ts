'use server'

import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { supabaseServer } from '@/lib/supabase/server'
import {
  checkStockAvailability,
  decrementStocks,
  formatStockError,
} from '@/lib/supabase/stock'

interface OrderItemPayload {
  product_id: string
  quantity: number
  unit_price: number
  total_price: number
  selected_color?: string | null
  selected_size?: string | null
}

interface OrderPayload {
  client_full_name: string
  client_phone: string
  wilaya: string
  commune: string
  delivery_type: 'home' | 'desk'
  address: string
  subtotal: number
  shipping_fee: number
  total: number
  items: OrderItemPayload[]
}

export async function POST(request: Request) {
  try {
    const payload = await request.json().catch(() => null)

    if (!payload) {
      return NextResponse.json({ error: 'Payload invalide.' }, { status: 400 })
    }

    const {
      client_full_name,
      client_phone,
      wilaya,
      commune,
      delivery_type,
      address,
      subtotal,
      shipping_fee,
      total,
      items,
    } = payload as OrderPayload

    if (
      !client_full_name ||
      !client_phone ||
      !wilaya ||
      !delivery_type ||
      (delivery_type === 'home' && !commune) ||
      typeof subtotal !== 'number' ||
      typeof shipping_fee !== 'number' ||
      typeof total !== 'number' ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json({ error: 'Données de commande manquantes ou invalides.' }, { status: 400 })
    }

    // Vérification du stock avant de créer la commande :
    // bloque la commande si un produit est en rupture ou en quantité insuffisante.
    try {
      const stockCheck = await checkStockAvailability(
        items.map((item) => ({ product_id: item.product_id, quantity: item.quantity }))
      )

      if (!stockCheck.ok) {
        return NextResponse.json(
          { error: formatStockError(stockCheck.issues) },
          { status: 409 }
        )
      }
    } catch (error) {
      return NextResponse.json(
        { error: (error as Error)?.message ?? 'Impossible de vérifier le stock.' },
        { status: 500 }
      )
    }

    const orderData = {
      client_full_name,
      client_phone,
      wilaya,
      commune,
      delivery_type,
      address,
      subtotal,
      shipping_fee,
      total,
      status: 'pending',
      placed_at: new Date().toISOString(),
    }

    const { data: insertedOrder, error: orderError } = await supabaseServer
      .from('orders')
      .insert([orderData])
      .select('id')
      .single()

    if (orderError || !insertedOrder) {
      return NextResponse.json(
        { error: orderError?.message ?? 'Impossible de créer la commande.' },
        { status: 500 }
      )
    }

    const orderId = insertedOrder.id
    // N'envoie que les champs valides de la table order_items
    const itemsPayload = items.map((item) => {
      const row: Record<string, unknown> = {
        order_id: orderId,
        product_id: item.product_id,
        quantity: item.quantity,
        unit_price: item.unit_price,
        total_price: item.total_price,
      }
      // Champs optionnels uniquement s'ils sont présents
      if (item.selected_color) row.selected_color = item.selected_color
      if (item.selected_size) row.selected_size = item.selected_size
      return row
    })

    const { error: itemsError } = await supabaseServer.from('order_items').insert(itemsPayload)

    if (itemsError) {
      return NextResponse.json(
        { error: itemsError.message ?? 'Impossible de créer les lignes de commande.' },
        { status: 500 }
      )
    }

    // Décrémentation automatique du stock : stock = stock - quantité commandée
    try {
      await decrementStocks(
        items.map((item) => ({ product_id: item.product_id, quantity: item.quantity }))
      )
    } catch (error) {
      return NextResponse.json(
        { error: (error as Error)?.message ?? 'Impossible de mettre à jour le stock.' },
        { status: 500 }
      )
    }

    // Invalide le cache de la page admin /admin/products pour un rafraîchissement immédiat
    revalidatePath('/admin/products')

    return NextResponse.json({ orderId })
  } catch (error) {
    console.error('[orders] Erreur inattendue :', (error as Error)?.message || error)
    return NextResponse.json({ error: 'Erreur interne du serveur.' }, { status: 500 })
  }
}
