// ===== Données simulées des produits =====
// Architecture préparée pour être remplacée par @supabase/supabase-js plus tard.
// Chaque produit suit une structure normalisée pour faciliter la migration vers Supabase.

export const products = [
  {
    id: 1,
    title: 'Casque Audio Pro X',
    description: 'Casque sans fil à réduction de bruit active, son haute fidélité 24h d\'autonomie.',
    longDescription:
      'Le Casque Audio Pro X vous plonge dans un son d\'une pureté remarquable grâce à sa réduction de bruit active de dernière génération. Avec 24 heures d\'autonomie et un confort d\'utilisation exceptionnel, il est le compagnon idéal pour vos voyages, vos sessions de travail ou vos moments de détente.',
    price: 299.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3781338/pexels-photo-3781338.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'Audio',
    badge: 'Nouveau',
    rating: 4.8,
    specs: {
      Dimensions: '18 × 17 × 8 cm',
      Poids: '254 g',
      'Autonomie': '24 heures',
      Connectivité: 'Bluetooth 5.3, USB-C',
      Composants: 'Haut-parleurs 40mm, ANC double micro',
      Garantie: '2 ans',
    },
  },
  {
    id: 2,
    title: 'Montre Connectée Series 7',
    description: 'Montre intelligente avec suivi de santé avancé, GPS intégré et écran AMOLED.',
    longDescription:
      'La Montre Connectée Series 7 combine élégance et technologie de pointe. Suivez votre santé en temps réel, recevez vos notifications et naviguez avec le GPS intégré, le tout sur un superbe écran AMOLED toujours actif qui s\'adapte à toutes les situations.',
    price: 449.0,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'Wearables',
    badge: 'Populaire',
    rating: 4.9,
    specs: {
      Dimensions: '44 × 38 × 11 mm',
      Poids: '52 g',
      'Écran': 'AMOLED 1.9" Always-On',
      'Autonomie': '18 heures',
      Composants: 'Capteur cardiaque, SpO2, GPS',
      Garantie: '2 ans',
    },
  },
  {
    id: 3,
    title: 'Clavier Mécanique RGB',
    description: 'Clavier mécanique avec rétroéclairage RGB personnalisable et switches hot-swappable.',
    longDescription:
      'Le Clavier Mécanique RGB offre une expérience de frappe exceptionnelle avec ses switches hot-swappable et son rétroéclairage RGB personnalisable parmi 16.8 millions de couleurs. Sa construction en aluminium assure une stabilité parfaite et une durabilité à toute épreuve.',
    price: 129.99,
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2698935/pexels-photo-2698935.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'Périphériques',
    badge: null,
    rating: 4.6,
    specs: {
      Dimensions: '44 × 13 × 4 cm',
      Poids: '1.1 kg',
      'Switches': 'Hot-swappable, Rouge linéaire',
      Rétroéclairage: 'RGB 16.8M couleurs',
      Composants: 'Châssis aluminium, repose-poignet',
      Garantie: '2 ans',
    },
  },
  {
    id: 4,
    title: 'Souris Gaming UltraLight',
    description: 'Souris gaming sans fil 16000 DPI, ultra-légère 65g avec capteur optique de précision.',
    longDescription:
      'La Souris Gaming UltraLight est conçue pour les joueurs les plus exigeants. Avec son châssis perforé de seulement 65g et son capteur optique 16000 DPI, elle offre une précision redoutable et des déplacements ultra-rapides, le tout sans fil.',
    price: 79.99,
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2118194/pexels-photo-2118194.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7979759/pexels-photo-7979759.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'Périphériques',
    badge: null,
    rating: 4.7,
    specs: {
      Dimensions: '12.5 × 6.8 × 4 cm',
      Poids: '65 g',
      'Capteur': 'Optique 16000 DPI',
      Connectivité: 'Sans fil 2.4GHz + Bluetooth',
      Composants: 'Switches Omron 50M, batterie Li-Po',
      Garantie: '2 ans',
    },
  },
  {
    id: 5,
    title: 'Écran 4K UltraWide 34"',
    description: 'Écran incurvé 34 pouces 4K, 144Hz, HDR400, parfait pour le gaming et la productivité.',
    longDescription:
      'L\'Écran 4K UltraWide 34" vous offre une immersion totale grâce à sa courbure 1800R et sa résolution 4K. Avec un taux de rafraîchissement de 144Hz et la compatibilité HDR400, chaque image est fluide et éclatante, que vous jouiez ou que vous travailliez.',
    price: 699.0,
    image: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/171508/pexels-photo-171508.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'Écrans',
    badge: 'Premium',
    rating: 4.9,
    specs: {
      Dimensions: '81 × 55 × 22 cm',
      Poids: '8.2 kg',
      'Écran': '34" incurvé 1800R, 4K 144Hz',
      'HDR': 'HDR400',
      Composants: 'Panel VA, 1ms GTG, FreeSync',
      Garantie: '3 ans',
    },
  },
  {
    id: 6,
    title: 'Webcam 4K Pro Stream',
    description: 'Webcam 4K 60fps avec autofocus, correction de lumière et double micro à réduction de bruit.',
    longDescription:
      'La Webcam 4K Pro Stream est l\'outil ultime pour vos streams et visioconférences. Filmant en 4K à 60 images par seconde, elle intègre un autofocus rapide, une correction automatique de la lumière et un double microphone à réduction de bruit pour une qualité audiovisuelle irréprochable.',
    price: 149.99,
    image: 'https://images.pexels.com/photos/5083407/pexels-photo-5083407.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/5083407/pexels-photo-5083407.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4513943/pexels-photo-4513943.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4513943/pexels-photo-4513943.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/5083407/pexels-photo-5083407.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'Périphériques',
    badge: null,
    rating: 4.5,
    specs: {
      Dimensions: '7 × 4 × 4 cm',
      Poids: '120 g',
      'Résolution': '4K 60fps',
      Composants: 'Capteur Sony 1/2.3", double micro',
      Connectivité: 'USB-C',
      Garantie: '2 ans',
    },
  },
  {
    id: 7,
    title: 'Enceinte Bluetooth Boom',
    description: 'Enceinte portable étanche IP67, son 360°, 30h d\'autonomie et charge sans fil.',
    longDescription:
      'L\'Enceinte Bluetooth Boom vous accompagne partout grâce à son design étanche IP67 et son son immersif à 360°. Avec 30 heures d\'autonomie et la charge sans fil, profitez de votre musique en continu, à la plage comme en montagne.',
    price: 89.99,
    image: 'https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1666071/pexels-photo-1666071.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/374020/pexels-photo-374020.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'Audio',
    badge: 'Promo',
    rating: 4.4,
    specs: {
      Dimensions: '9 × 9 × 20 cm',
      Poids: '540 g',
      'Autonomie': '30 heures',
      'Étanchéité': 'IP67',
      Composants: 'Haut-parleurs 360°, batterie 5000mAh',
      Garantie: '2 ans',
    },
  },
  {
    id: 8,
    title: 'Chargeur MagSafe 3-en-1',
    description: 'Station de charge sans fil 3-en-1 pour iPhone, Apple Watch et AirPods, 15W rapide.',
    longDescription:
      'Le Chargeur MagSafe 3-en-1 centralise la recharge de tous vos appareils Apple en un seul support élégant. Chargez simultanément votre iPhone à 15W, votre Apple Watch et vos AirPods, le tout sans fil et avec un alignement magnétique parfait.',
    price: 59.99,
    image: 'https://images.pexels.com/photos/4526473/pexels-photo-4526473.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/4526473/pexels-photo-4526473.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4526473/pexels-photo-4526473.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4526473/pexels-photo-4526473.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'Accessoires',
    badge: null,
    rating: 4.6,
    specs: {
      Dimensions: '15 × 10 × 2 cm',
      Poids: '180 g',
      'Puissance': '15W sans fil',
      Composants: 'Module MagSafe, pad induction',
      Connectivité: 'USB-C 20W',
      Garantie: '1 an',
    },
  },
];

// Catégories uniques pour les filtres (préparé pour Supabase)
export const categories = ['Tous', ...new Set(products.map((p) => p.category))];

// Récupère un produit par son identifiant (préparé pour Supabase)
export function getProductById(id) {
  return products.find((p) => p.id === parseInt(id, 10));
}
