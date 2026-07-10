'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  MessageSquare,
  Clock,
} from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';

// ===== Page Contact =====
// Formulaire de contact avec inputs stylisés + section latérale avec infos
// et bouton de validation animé (effet de micro-pression au clic).

// Informations de contact affichées dans la section latérale
const contactInfos = [
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@techstore.fr',
    href: 'mailto:contact@techstore.fr',
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: '+33 4 78 00 00 00',
    href: 'tel:+33478000000',
  },
  {
    icon: MapPin,
    label: 'Localisation',
    value: '42 Rue de la Tech, 69000 Lyon, France',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Horaires',
    value: 'Lun – Sam : 9h – 19h',
    href: '#',
  },
];

export default function ContactPage() {
  // État du formulaire
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: '',
  });
  // Indique si le formulaire a été envoyé avec succès
  const [submitted, setSubmitted] = useState(false);

  // Gère la soumission du formulaire (mock — aucune backend connecté)
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    // Réinitialise après 3 secondes
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ nom: '', email: '', message: '' });
    }, 3000);
  }

  return (
    <SiteLayout>
      {/* ===== En-tête de page ===== */}
      <motion.section
        className="relative overflow-hidden rounded-3xl glass-card mt-6 p-8 sm:p-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full glass-light px-4 py-1.5 text-sm font-medium text-primary">
            <MessageSquare className="h-4 w-4" />
            Contactez-nous
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Une question ?{' '}
            <span className="text-gradient">Parlons-en</span>
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">
            Notre équipe est à votre écoute pour vous accompagner dans tous vos
            besoins tech.
          </p>
        </div>
      </motion.section>

      {/* ===== Grille : Formulaire + Infos latérales ===== */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* ===== Formulaire de contact (2/3 de la largeur) ===== */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="rounded-3xl glass-card p-6 sm:p-8">
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              Envoyez-nous un message
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Champ Nom */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="nom"
                  className="text-sm font-medium text-foreground"
                >
                  Nom complet
                </label>
                <input
                  id="nom"
                  type="text"
                  required
                  value={formData.nom}
                  onChange={(e) =>
                    setFormData({ ...formData, nom: e.target.value })
                  }
                  placeholder="Votre nom"
                  className="h-12 rounded-xl border border-border/50 bg-background/50 px-4 text-sm outline-none backdrop-blur-md transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground"
                />
              </div>

              {/* Champ Email */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-foreground"
                >
                  Adresse email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="vous@exemple.fr"
                  className="h-12 rounded-xl border border-border/50 bg-background/50 px-4 text-sm outline-none backdrop-blur-md transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground"
                />
              </div>

              {/* Champ Message */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Décrivez votre demande..."
                  className="rounded-xl border border-border/50 bg-background/50 px-4 py-3 text-sm outline-none backdrop-blur-md transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground"
                />
              </div>

              {/* Bouton de validation animé avec effet de micro-pression */}
              <motion.button
                type="submit"
                className="relative flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-primary to-accent text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.span
                      key="success"
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <CheckCircle2 className="h-5 w-5" />
                      Message envoyé !
                    </motion.span>
                  ) : (
                    <motion.span
                      key="default"
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <Send className="h-4 w-4" />
                      Envoyer le message
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* ===== Section latérale : Infos de contact ===== */}
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="rounded-3xl glass-card p-6">
            <h2 className="mb-5 text-xl font-bold text-foreground">
              Informations
            </h2>

            <div className="flex flex-col gap-4">
              {contactInfos.map((info, i) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  className="group flex items-start gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                >
                  {/* Icône dans un conteneur en verre */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 transition-transform group-hover:scale-110">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {info.label}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Carte stylisée (placeholder) */}
          <motion.div
            className="relative overflow-hidden rounded-3xl glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/30">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">
                  TechStore Lyon
                </p>
                <p className="text-xs text-muted-foreground">
                  Au cœur de la Presqu'île
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </SiteLayout>
  );
}
