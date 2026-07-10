'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Cpu } from 'lucide-react';

// ===== Écran de chargement premium =====
// Affiche le logo et "Veuillez patienter..." puis disparaît en fondu.
export function SplashScreen() {
  const [visible, setVisible] = useState(true);

  // Disparition automatique après 2.2 secondes
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Halo lumineux en arrière-plan */}
          <motion.div
            className="absolute h-[500px] w-[500px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, hsl(var(--primary) / 0.25), transparent 70%)',
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Logo animé */}
          <motion.div
            className="relative flex flex-col items-center gap-6"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <motion.div
              className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-2xl shadow-primary/30"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Cpu className="h-10 w-10 text-white" />
            </motion.div>

            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight text-gradient">
                TechStore
              </h1>
              <motion.p
                className="mt-3 text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Veuillez patienter...
              </motion.p>
            </div>

            {/* Barre de chargement animée */}
            <motion.div
              className="h-1 w-40 overflow-hidden rounded-full bg-muted"
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
