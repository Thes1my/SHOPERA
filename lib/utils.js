import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Fonction utilitaire pour fusionner les classes Tailwind de manière intelligente
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Formate un prix en euros avec le bon formatage français
export function formatPrice(price) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(price);
}
