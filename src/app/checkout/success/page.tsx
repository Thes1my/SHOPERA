'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import OrderConfirmation from '@/components/checkout/OrderConfirmation'

function SuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('order') || ''

  return <OrderConfirmation orderNumber={orderNumber} />
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
          <div className="text-white text-lg">Chargement...</div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  )
}