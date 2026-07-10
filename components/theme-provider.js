'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';

// Fournisseur de thème (clair/sombre) basé sur next-themes
export function ThemeProvider({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
