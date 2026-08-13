import { supabaseServer } from './server'

export interface StockLine {
  product_id: string
  quantity: number
}

export interface StockIssue {
  product_id: string
  title: string
  requested: number
  available: number
}

export interface StockCheckResult {
  ok: boolean
  issues: StockIssue[]
}

interface ProductStockRow {
  id: string
  title: string | null
  stock: number | null
}

/**
 * Vérifie que tous les produits d'une commande existent et disposent d'un
 * stock suffisant pour la quantité commandée. Ne modifie rien en base.
 */
export async function checkStockAvailability(lines: StockLine[]): Promise<StockCheckResult> {
  const ids = [...new Set(lines.map((line) => line.product_id))]

  const { data, error } = await supabaseServer
    .from('products')
    .select('id, title, stock')
    .in('id', ids)

  if (error) {
    throw new Error(`Impossible de vérifier le stock : ${error.message}`)
  }

  const byId = new Map<string, ProductStockRow>((data ?? []).map((product) => [product.id, product]))

  // Quantités agrégées par produit (un produit peut apparaître plusieurs fois)
  const totals = new Map<string, number>()
  for (const line of lines) {
    totals.set(line.product_id, (totals.get(line.product_id) ?? 0) + line.quantity)
  }

  const issues: StockIssue[] = []
  for (const [productId, requested] of totals) {
    const product = byId.get(productId)
    const available = product?.stock ?? 0

    // Produit introuvable OU stock insuffisant (dont stock === 0 → rupture)
    if (!product || available < requested) {
      issues.push({
        product_id: productId,
        title: product?.title ?? 'Produit introuvable',
        requested,
        available,
      })
    }
  }

  return { ok: issues.length === 0, issues }
}

/**
 * Décrémente le stock de chaque produit de la quantité commandée.
 *
 * Garanties de sécurité :
 *  - nouvelle valeur plafonnée à 0 minimum (jamais négative) ;
 *  - mise à jour conditionnelle `stock >= quantité` : si le stock a changé
 *    entre la vérification et la mise à jour (commande concurrente), la mise
 *    à jour ne s'applique pas et la commande est refusée.
 */
export async function decrementStocks(lines: StockLine[]): Promise<void> {
  for (const line of lines) {
    const { data: current, error: readError } = await supabaseServer
      .from('products')
      .select('stock')
      .eq('id', line.product_id)
      .maybeSingle()

    if (readError) {
      throw new Error(`Impossible de lire le stock du produit : ${readError.message}`)
    }

    const currentStock = current?.stock ?? 0
    const newStock = Math.max(currentStock - line.quantity, 0)

    const { data: updated, error: updateError } = await supabaseServer
      .from('products')
      .update({ stock: newStock, updated_at: new Date().toISOString() })
      .eq('id', line.product_id)
      .gte('stock', line.quantity)
      .select('id')
      .maybeSingle()

    if (updateError) {
      throw new Error(`Impossible de mettre à jour le stock du produit : ${updateError.message}`)
    }

    if (!updated) {
      throw new Error('Stock insuffisant pour finaliser la commande. Veuillez réessayer.')
    }
  }
}

/** Formate le message d'erreur de rupture de stock pour l'envoyer au client. */
export function formatStockError(issues: StockIssue[]): string {
  const details = issues
    .map((issue) => {
      if (issue.available <= 0) {
        return `« ${issue.title} » est en rupture de stock`
      }
      return `« ${issue.title} » : stock disponible ${issue.available} (quantité demandée ${issue.requested})`
    })
    .join(', ')

  return `Certains produits ne sont plus disponibles : ${details}. Veuillez modifier votre panier.`
}
