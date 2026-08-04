'use client'

import { motion } from 'framer-motion'
import { categories } from '@/data/products'

interface FilterBarProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export default function FilterBar({
  selectedCategory,
  onCategoryChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <motion.button
          key={category}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 rounded-full text-sm font-medium font-sans transition-all duration-200 ${
            selectedCategory === category
              ? 'bg-olive-500 text-white shadow-subtle'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-olive-300 hover:text-olive-600'
          }`}
        >
          {category}
        </motion.button>
      ))}
    </div>
  )
}