'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

// Stagger animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

const imageWrapperVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: [0.25, 0.1, 0.25, 1] as const, delay: 0.4 },
  },
}

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] sm:min-h-screen flex items-center overflow-hidden bg-black">
      {/* Split Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[70vh]">

          {/* Left - Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-20"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 mb-6 sm:mb-8"
            >
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                Livraison 58 Wilayas
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 leading-[0.95] tracking-tighter"
            >
              Discover The Best
              <span className="block text-zinc-500">Products</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base md:text-lg text-zinc-400 mb-8 sm:mb-10 max-w-lg leading-relaxed"
            >
              Explore our curated selection of premium products. Fast delivery, cash on payment,
              and an experience without friction.
            </motion.p>

            {/* CTA */}
            <motion.div variants={itemVariants}>
              <Link href="/products">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-2 bg-white text-black rounded-none md:rounded-sm px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
                >
                  Explorer la collection
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right - Image with Giant SHOPERA Watermark */}
          <motion.div
            variants={imageWrapperVariants}
            initial="hidden"
            animate="visible"
            className="relative flex items-center justify-center"
          >
            {/* Giant SHOPERA Watermark - Filigrane */}
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] as const, delay: 0.3 }}
              className="absolute text-[13vw] font-black tracking-tighter leading-none text-white/10 select-none pointer-events-none"
              style={{
                fontSize: 'clamp(6rem, 13vw, 16rem)',
                lineHeight: 0.9,
              }}
            >
              SHOPERA
            </motion.span>

            {/* Product Video with Hover Zoom */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
              className="relative w-full max-w-lg aspect-[4/5] overflow-hidden"
            >
              <video
                src="/hero%20video.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-zinc-700 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-zinc-600 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}