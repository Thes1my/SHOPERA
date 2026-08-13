// Segment dynamique : interdit toute mise en cache serveur (Server Component),
// pour que la page /admin/products et ses sous-routes (nouveau produit…) soient
// toujours rendues à la demande et reflètent l'état réel de la base Supabase.
// (Ne peut pas être déclaré dans page.tsx, qui est un Client Component.)
export const dynamic = 'force-dynamic'
export const revalidate = 0

export default function AdminProductsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
