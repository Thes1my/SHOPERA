// Données mockées centralisées pour toute l'application

export interface MockOrder {
  id: string
  client: {
    firstName: string
    lastName: string
    phone: string
    secondaryPhone?: string
  }
  wilaya: string
  commune: string
  deliveryType: 'home' | 'desk'
  products: {
    name: string
    variant?: string
    quantity: number
    price: number
  }[]
  subtotal: number
  shippingFee: number
  discount: number
  total: number
  status: 'En attente' | 'Confirmée' | 'Expédiée' | 'Livrée' | 'Annulée'
  date: string
  address: string
}

export interface MockUser {
  id: string
  username: string
  name: string
  role: 'superadmin' | 'manager' | 'commercial'
  createdAt: string
}

export interface MockProduct {
  id: string
  name: string
  shortDescription: string
  detailedDescription: string
  price: number
  originalPrice?: number
  purchasePrice?: number
  category: string
  brand: string
  stock: number
  lowStockThreshold: number
  images: string[]
  variants: {
    id: string
    size?: string
    color?: string
    colorHex?: string
    stock: number
    price?: number
  }[]
  shipping: {
    type: 'standard' | 'specific'
    wilayaPrices?: { wilayaId: number; price: number }[]
    standardPrice?: number
  }
  visible: boolean
  reference: string
  createdAt: string
}

// Commandes mockées
export const mockOrders: MockOrder[] = [
  {
    id: 'SH-ABC123',
    client: { firstName: 'Ahmed', lastName: 'Benali', phone: '0555 123 456', secondaryPhone: '0660 987 654' },
    wilaya: 'Alger',
    commune: 'Bab El Oued',
    deliveryType: 'home',
    products: [
      { name: 'Hoodie Premium', variant: 'Noir / M', quantity: 2, price: 8500 },
      { name: 'T-shirt Essential', variant: 'Blanc / L', quantity: 1, price: 4500 }
    ],
    subtotal: 21500,
    shippingFee: 500,
    discount: 0,
    total: 22000,
    status: 'En attente',
    date: '2024-01-15',
    address: '123 Rue Didouche Mourad, Bab El Oued, Alger'
  },
  {
    id: 'SH-DEF456',
    client: { firstName: 'Fatima', lastName: 'Khadraoui', phone: '0666 789 012', secondaryPhone: '' },
    wilaya: 'Oran',
    commune: 'Centre-ville',
    deliveryType: 'desk',
    products: [
      { name: 'Sneakers Urban', variant: 'Blanc / 42', quantity: 1, price: 25000 }
    ],
    subtotal: 25000,
    shippingFee: 400,
    discount: 0,
    total: 25400,
    status: 'Confirmée',
    date: '2024-01-15',
    address: 'Bureau principal Oran, Centre-ville'
  },
  {
    id: 'SH-GHI789',
    client: { firstName: 'Mohamed', lastName: 'Amrani', phone: '0777 345 678', secondaryPhone: '0555 111 222' },
    wilaya: 'Constantine',
    commune: 'El Khroub',
    deliveryType: 'home',
    products: [
      { name: 'Montre Minimaliste', variant: 'Acier', quantity: 1, price: 15000 },
      { name: 'Sac à Dos Tech', variant: 'Noir', quantity: 1, price: 12000 }
    ],
    subtotal: 27000,
    shippingFee: 700,
    discount: 2000,
    total: 25700,
    status: 'Expédiée',
    date: '2024-01-14',
    address: '45 Avenue de l\'ALN, El Khroub, Constantine'
  },
  {
    id: 'SH-JKL012',
    client: { firstName: 'Amina', lastName: 'Sahraoui', phone: '0555 901 234', secondaryPhone: '' },
    wilaya: 'Annaba',
    commune: 'Berrahal',
    deliveryType: 'home',
    products: [
      { name: 'Hoodie Premium', variant: 'Gris / L', quantity: 3, price: 8500 }
    ],
    subtotal: 25500,
    shippingFee: 750,
    discount: 0,
    total: 26250,
    status: 'Livrée',
    date: '2024-01-14',
    address: '78 Rue de la République, Berrahal, Annaba'
  },
  {
    id: 'SH-MNO345',
    client: { firstName: 'Yacine', lastName: 'Haddad', phone: '0666 567 890', secondaryPhone: '0777 222 333' },
    wilaya: 'Béjaïa',
    commune: 'Centre-ville',
    deliveryType: 'desk',
    products: [
      { name: 'T-shirt Essential', variant: 'Noir / XL', quantity: 5, price: 4500 }
    ],
    subtotal: 22500,
    shippingFee: 400,
    discount: 2500,
    total: 20400,
    status: 'Annulée',
    date: '2024-01-13',
    address: 'Commande annulée par le client'
  },
]

// Utilisateur admin par défaut
export const defaultAdmin: MockUser = {
  id: 'admin-1',
  username: 'admin',
  name: 'Super Admin',
  role: 'superadmin',
  createdAt: new Date().toISOString().split('T')[0],
}

// Produits mockés pour l'admin
export const defaultProducts: MockProduct[] = [
  {
    id: '1',
    name: 'Hoodie Premium',
    shortDescription: 'Hoodie en coton bio avec broderie signature.',
    detailedDescription: 'Un hoodie haut de gamme confectionné dans un coton biologique ultra-doux. Sa coupe moderne et sa broderie signature en font une pièce incontournable de votre garde-robe. Disponible en plusieurs coloris.',
    price: 8500,
    originalPrice: 12000,
    purchasePrice: 5000,
    category: 'Vêtements',
    brand: 'SHOPERA Original',
    stock: 45,
    lowStockThreshold: 5,
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200'],
    variants: [
      { id: 'v1', size: 'S', color: 'Noir', colorHex: '#000000', stock: 15 },
      { id: 'v2', size: 'M', color: 'Noir', colorHex: '#000000', stock: 20 },
      { id: 'v3', size: 'L', color: 'Noir', colorHex: '#000000', stock: 10 },
    ],
    shipping: { type: 'standard', standardPrice: 800 },
    visible: true,
    reference: 'HD-PRM-001',
    createdAt: '2024-01-10',
  },
  {
    id: '2',
    name: 'Sneakers Urban',
    shortDescription: 'Sneakers en cuir blanc avec semelle crantée.',
    detailedDescription: 'Des sneakers au design urbain fabriquées en cuir de première qualité. La semelle crantée offre un confort optimal pour une utilisation quotidienne. Parfaites pour un look casual chic.',
    price: 25000,
    purchasePrice: 15000,
    category: 'Chaussures',
    brand: 'SHOPERA Street',
    stock: 12,
    lowStockThreshold: 5,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200'],
    variants: [
      { id: 'v4', size: '42', color: 'Blanc', colorHex: '#FFFFFF', stock: 5 },
      { id: 'v5', size: '43', color: 'Blanc', colorHex: '#FFFFFF', stock: 7 },
    ],
    shipping: { type: 'standard', standardPrice: 1000 },
    visible: true,
    reference: 'SN-URB-002',
    createdAt: '2024-01-08',
  },
  {
    id: '3',
    name: 'Montre Minimaliste',
    shortDescription: 'Montre à quartz au design épuré, bracelet acier.',
    detailedDescription: 'Une montre au design minimaliste avec un mouvement à quartz suisse de précision. Le bracelet en acier inoxydable brossé et le cadran épuré en font un accessoire intemporel.',
    price: 15000,
    purchasePrice: 8000,
    category: 'Accessoires',
    brand: 'SHOPERA Time',
    stock: 8,
    lowStockThreshold: 5,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'],
    variants: [],
    shipping: { type: 'standard', standardPrice: 500 },
    visible: false,
    reference: 'MT-MIN-003',
    createdAt: '2024-01-05',
  },
  {
    id: '4',
    name: 'Sac à Dos Tech',
    shortDescription: 'Sac à dos 25L avec compartiment PC 15".',
    detailedDescription: 'Un sac à dos technique avec compartiment rembourré pour PC jusqu\'à 15 pouces. 25L de capacité avec multiples poches de rangement. Idéal pour les professionnels en déplacement.',
    price: 12000,
    originalPrice: 15000,
    purchasePrice: 7000,
    category: 'Accessoires',
    brand: 'SHOPERA Tech',
    stock: 23,
    lowStockThreshold: 5,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200'],
    variants: [
      { id: 'v6', color: 'Noir', colorHex: '#000000', stock: 15 },
      { id: 'v7', color: 'Gris', colorHex: '#808080', stock: 8 },
    ],
    shipping: { type: 'standard', standardPrice: 1200 },
    visible: true,
    reference: 'SD-TECH-004',
    createdAt: '2024-01-03',
  },
  {
    id: '5',
    name: 'T-shirt Essential',
    shortDescription: 'T-shirt coton bio coupe regular, disponible en 6 couleurs.',
    detailedDescription: 'Le t-shirt essentiel de votre garde-robe. Fabriqué en coton bio certifié GOTS, il offre un confort incomparable. Sa coupe regular et ses finitions soignées en font un basique indémodable.',
    price: 4500,
    purchasePrice: 2000,
    category: 'Vêtements',
    brand: 'SHOPERA Original',
    stock: 100,
    lowStockThreshold: 10,
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200'],
    variants: [
      { id: 'v8', size: 'S', color: 'Blanc', colorHex: '#FFFFFF', stock: 25 },
      { id: 'v9', size: 'M', color: 'Blanc', colorHex: '#FFFFFF', stock: 30 },
      { id: 'v10', size: 'L', color: 'Blanc', colorHex: '#FFFFFF', stock: 20 },
      { id: 'v11', size: 'XL', color: 'Blanc', colorHex: '#FFFFFF', stock: 15 },
      { id: 'v12', size: 'M', color: 'Noir', colorHex: '#000000', stock: 10 },
    ],
    shipping: { type: 'standard', standardPrice: 500 },
    visible: true,
    reference: 'TS-ESS-005',
    createdAt: '2023-12-28',
  },
]

// Données pour les analytics
export const salesData = [
  { month: 'Jan', ventes: 45000, commandes: 45 },
  { month: 'Fév', ventes: 52000, commandes: 52 },
  { month: 'Mar', ventes: 48000, commandes: 48 },
  { month: 'Avr', ventes: 61000, commandes: 61 },
  { month: 'Mai', ventes: 55000, commandes: 55 },
  { month: 'Juin', ventes: 67000, commandes: 67 },
]

export const topProducts = [
  { name: 'Hoodie Premium', ventes: 125, revenu: 1062500 },
  { name: 'Sneakers Urban', ventes: 89, revenu: 2225000 },
  { name: 'T-shirt Essential', ventes: 210, revenu: 945000 },
  { name: 'Sac à Dos Tech', ventes: 67, revenu: 804000 },
  { name: 'Montre Minimaliste', ventes: 45, revenu: 675000 },
]

// Utilisateurs mockés pour l'admin
export const mockUsers: MockUser[] = [
  defaultAdmin,
  {
    id: 'admin-2',
    username: 'manager',
    name: 'Manager Boutique',
    role: 'manager',
    createdAt: '2024-01-01',
  },
  {
    id: 'admin-3',
    username: 'commercial',
    name: 'Commercial',
    role: 'commercial',
    createdAt: '2024-01-05',
  },
]