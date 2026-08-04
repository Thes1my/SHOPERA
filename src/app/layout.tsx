import type { Metadata, Viewport } from 'next'
import './globals.css'
import SplashScreen from '@/components/ui/SplashScreen'
import SiteShell from '@/components/providers/SiteShell'
import Providers from '@/components/Providers'

export const metadata: Metadata = {
  title: 'SHOPERA - E-Commerce Premium',
  description: 'Votre destination premium pour les produits tech et lifestyle.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="dark">
      <body className="flex flex-col min-h-screen bg-gray-950 text-white antialiased">
        <Providers>
          <SplashScreen />
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  )
}