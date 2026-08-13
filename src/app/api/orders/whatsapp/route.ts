import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { supabaseServer } from '@/lib/supabase/server'
import {
  checkStockAvailability,
  decrementStocks,
  formatStockError,
} from '@/lib/supabase/stock'

interface WhatsAppOrderItem {
  product_id: string
  quantity: number
  unit_price: number
  total_price: number
  selected_color?: string | null
  selected_size?: string | null
}

interface WhatsAppOrderPayload {
  client_full_name?: string
  client_phone?: string
  wilaya?: string
  commune?: string
  delivery_type?: 'home' | 'desk'
  address?: string
  subtotal: number
  shipping_fee: number
  total: number
  items: WhatsAppOrderItem[]
}

export async function POST(request: Request) {
  try {
    const payload = await request.json().catch(() => null)

    if (!payload) {
      return NextResponse.json({ error: 'Payload invalide.' }, { status: 400 })
    }

    const {
      items,
      subtotal,
      shipping_fee,
      total,
    } = payload as WhatsAppOrderPayload

    if (
      !Array.isArray(items) ||
      items.length === 0 ||
      typeof subtotal !== 'number' ||
      typeof shipping_fee !== 'number' ||
      typeof total !== 'number'
    ) {
      return NextResponse.json({ error: 'Données de commande invalides.' }, { status: 400 })
    }

    // Vérification du stock avant de créer la commande WhatsApp.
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

    // Commande WhatsApp : tolérante aux champs non remplis par le visiteur
    const orderData = {
      client_full_name: payload.client_full_name?.trim() || 'Client WhatsApp',
      client_phone: payload.client_phone?.trim() || '',
      wilaya: payload.wilaya || '',
      commune: payload.commune || '',
      delivery_type: payload.delivery_type || 'desk',
      address: payload.address || '',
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
        { error: orderError?.message ?? 'Impossible de créer la commande WhatsApp.' },
        { status: 500 }
      )
    }

    const itemsPayload = items.map((item) => {
      const row: Record<string, unknown> = {
        order_id: insertedOrder.id,
        product_id: item.product_id,
        quantity: item.quantity,
        unit_price: item.unit_price,
        total_price: item.total_price,
      }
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

    return NextResponse.json({ orderId: insertedOrder.id })
  } catch (error) {
    console.error('[orders/whatsapp] Erreur inattendue :', (error as Error)?.message || error)
    return NextResponse.json({ error: 'Erreur interne du serveur.' }, { status: 500 })
  }
}
