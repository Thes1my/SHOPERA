'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'
import Header from '@/components/ecommerce/Header'
import Footer from '@/components/ecommerce/Footer'
import CartDrawer from '@/components/ecommerce/CartDrawer'
import MaintenancePage from '@/components/MaintenancePage'
import { useAuth } from '@/context/AuthContext'

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [isMounted, setIsMounted] = useState(false)
  const isAdminPage = pathname?.startsWith('/admin') || pathname?.startsWith('/super-admin')
  const { maintenanceMode } = useAuth()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  // Mode Maintenance : bloquer les routes publiques (sauf admin)
  if (maintenanceMode && !isAdminPage) {
    return <MaintenancePage />
  }

  return (
    <>
      <Header />
      {/* Padding adapté : 92px pour le header client, 0 pour admin */}
      <main className={`flex-1 ${isAdminPage ? '' : 'pt-[92px]'}`}>
        {children}
      </main>
      {!isAdminPage && <Footer />}
      {!isAdminPage && <CartDrawer />}
    </>
  )
}