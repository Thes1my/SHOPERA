'use client';

import { motion } from 'framer-motion';
import { categories } from '@/lib/products';

// ===== Barre de filtres par catégorie =====
export function CategoryFilter({ activeCategory, setActiveCategory }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {categories.map((category, i) => {
        const isActive = activeCategory === category;
        return (
          <motion.button
            key={category}
            onClick={() => setActiveCategory(category)}
            className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Fond actif animé */}
            {isActive && (
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent shadow-lg shadow-primary/25"
                layoutId="active-category"
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              />
            )}
            <span
              className={`relative z-10 ${
                isActive
                  ? 'text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {category}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
