'use client';

import { motion } from 'framer-motion';
import {
  Sparkles,
  Award,
  Lightbulb,
  Headphones,
  Rocket,
  Heart,
  Target,
} from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';

// ===== Page À Propos =====
// Raconte l'histoire de TechStore et présente les valeurs de l'entreprise.
// Les blocs de texte s'animent à l'apparition lors du défilement (whileInView).

// Données des valeurs de l'entreprise
const values = [
  {
    icon: Award,
    title: 'Qualité',
    description:
      'Chaque produit est rigoureusement testé et sélectionné pour garantir une expérience exceptionnelle à nos clients.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'Nous explorons en permanence les dernières technologies pour vous offrir ce que demain a de meilleur.',
  },
  {
    icon: Headphones,
    title: 'Service Client',
    description:
      'Une équipe dédiée, disponible 7j/7, pour vous accompagner avant, pendant et après votre achat.',
  },
  {
    icon: Rocket,
    title: 'Rapidité',
    description:
      'Expédition express en 24h et livraison gratuite dès 50€ d\'achat partout en France.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description:
      'Nous sommes avant tout des passionnés de technologie qui aiment partager leur univers avec vous.',
  },
  {
    icon: Target,
    title: 'Engagement',
    description:
      'Une démarche éco-responsable avec des emballages recyclables et des partenaires locaux.',
  },
];

// Étapes clés de l'histoire de TechStore
const timeline = [
  {
    year: '2019',
    title: 'Les débuts',
    text: 'TechStore naît dans un petit garage à Lyon, fondée par trois passionnés de high-tech.',
  },
  {
    year: '2021',
    title: 'Premier million',
    text: 'Après deux années de croissance, nous franchissons le cap du million d\'euros de chiffre d\'affaires.',
  },
  {
    year: '2023',
    title: 'Expansion européenne',
    text: 'TechStore s\'exporté au-delà des frontières françaises et livre désormais dans 12 pays.',
  },
  {
    year: '2026',
    title: 'La révolution continue',
    text: 'Aujourd\'hui, plus de 500 000 clients nous font confiance pour leurs achats tech.',
  },
];

export default function AproposPage() {
  return (
    <SiteLayout>
      {/* ===== Section Hero ===== */}
      <section className="relative overflow-hidden rounded-3xl glass-card mt-6 p-8 sm:p-12 lg:p-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

        <motion.div
          className="relative z-10 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full glass-light px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Notre histoire
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            La passion tech au service de{' '}
            <span className="text-gradient">votre quotidien</span>
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">
            Depuis 2019, TechStore s'engage à rendre la technologie de pointe
            accessible à tous, avec un service irréprochable.
          </p>
        </motion.div>
      </section>

      {/* ===== Section Notre Histoire ===== */}
      <section className="mt-16">
        <motion.h2
          className="mb-10 text-3xl font-bold tracking-tight text-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Notre Histoire
        </motion.h2>

        {/* Frise chronologique animée au défilement */}
        <div className="relative">
          {/* Ligne verticale de la frise */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary via-accent to-transparent sm:left-1/2" />

          <div className="flex flex-col gap-12">
            {timeline.map((step, i) => (
              <motion.div
                key={step.year}
                className={`relative flex items-start gap-6 sm:w-1/2 ${
                  i % 2 === 0
                    ? 'sm:pr-12 sm:text-right'
                    : 'sm:ml-auto sm:pl-12'
                }`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {/* Point sur la frise */}
                <div
                  className={`absolute left-4 top-1 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/30 sm:left-1/2 ${
                    i % 2 === 0 ? 'sm:left-full sm:-translate-x-full' : ''
                  }`}
                >
                  <div className="h-3 w-3 rounded-full bg-white dark:bg-background" />
                </div>

                {/* Contenu textuel */}
                <div className="ml-12 sm:ml-0">
                  <span className="text-2xl font-bold text-gradient">
                    {step.year}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section Nos Valeurs ===== */}
      <section className="mt-20">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Nos Valeurs
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Les principes qui guident chacune de nos décisions au quotidien.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              className="group relative overflow-hidden rounded-2xl glass-card p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Halo lumineux au survol */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              {/* Icône animée */}
              <motion.div
                className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20"
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <value.icon className="h-7 w-7 text-primary" />
              </motion.div>

              <h3 className="mb-2 text-lg font-bold text-foreground">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== Section Statistiques ===== */}
      <section className="mt-20">
        <motion.div
          className="grid grid-cols-2 gap-4 rounded-3xl glass-card p-8 lg:grid-cols-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {[
            { value: '500K+', label: 'Clients satisfaits' },
            { value: '12', label: 'Pays desservis' },
            { value: '1500+', label: 'Produits en catalogue' },
            { value: '4.9/5', label: 'Note moyenne' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <p className="text-3xl font-bold text-gradient sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </SiteLayout>
  );
}
