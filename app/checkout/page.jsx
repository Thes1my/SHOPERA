'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  CreditCard,
  Truck,
  ShieldCheck,
  CheckCircle2,
  ShoppingBag,
  Lock,
  Wallet,
} from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/utils';

// ===== Page de Checkout (Validation de commande) =====
// Interface en 2 colonnes (desktop) / empilée (mobile) :
// - Gauche : formulaire de livraison + paiement
// - Droite : récapitulatif collant (sticky) des articles + total

// Frais de livraison fictifs
const SHIPPING_FEE = 5.99;
// Seuil de livraison gratuite
const FREE_SHIPPING_THRESHOLD = 50;

// Configuration des champs du formulaire pour la validation visuelle
const formFields = {
  nom: { label: 'Nom', type: 'text', placeholder: 'Dupont', required: true },
  prenom: { label: 'Prénom', type: 'text', placeholder: 'Jean', required: true },
  email: { label: 'Email', type: 'email', placeholder: 'jean.dupont@exemple.fr', required: true },
  adresse: { label: 'Adresse', type: 'text', placeholder: '12 Rue de la Paix', required: true },
  ville: { label: 'Ville', type: 'text', placeholder: 'Paris', required: true },
  telephone: { label: 'Téléphone', type: 'tel', placeholder: '+33 6 12 34 56 78', required: true },
};

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();

  // État du formulaire de livraison
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    email: '',
    adresse: '',
    ville: '',
    telephone: '',
  });

  // État du formulaire de paiement (carte bancaire fictive)
  const [card, setCard] = useState({
    number: '',
    expiry: '',
    cvc: '',
  });

  // Méthode de paiement sélectionnée : 'card' ou 'cod' (paiement à la livraison)
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Indique si la commande a été confirmée
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  // Champs touchés par l'utilisateur (pour la validation visuelle au blur)
  const [touched, setTouched] = useState({});

  // Frais de livraison (gratuits si le sous-total dépasse le seuil)
  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD || totalPrice === 0 ? 0 : SHIPPING_FEE;
  // Total général = sous-total + frais de livraison
  const grandTotal = totalPrice + shipping;

  // Valide un champ : non vide pour les champs requis, format email pour l'email
  function isFieldValid(name, value) {
    if (!formFields[name]?.required) return true;
    if (!value.trim()) return false;
    if (name === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    return true;
  }

  // Met à jour un champ du formulaire de livraison
  function handleFormChange(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // Met à jour un champ de la carte bancaire
  function handleCardChange(name, value) {
    setCard((prev) => ({ ...prev, [name]: value }));
  }

  // Gère la soumission de la commande (mock — aucune backend connecté)
  function handleConfirmOrder(e) {
    e.preventDefault();
    setOrderConfirmed(true);
    clearCart();
  }

  // ===== État : Panier vide =====
  if (items.length === 0 && !orderConfirmed) {
    return (
      <SiteLayout>
        <motion.div
          className="flex flex-col items-center justify-center py-24 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </motion.div>
          <motion.h1
            className="text-2xl font-bold text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Votre panier est vide
          </motion.h1>
          <motion.p
            className="mt-2 text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Ajoutez des produits avant de valider votre commande.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/#produits"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour à la boutique
            </Link>
          </motion.div>
        </motion.div>
      </SiteLayout>
    );
  }

  // ===== État : Commande confirmée =====
  if (orderConfirmed) {
    return (
      <SiteLayout>
        <motion.div
          className="flex flex-col items-center justify-center py-24 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-600/20"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            <CheckCircle2 className="h-12 w-12 text-emerald-500" />
          </motion.div>
          <motion.h1
            className="text-3xl font-bold text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Commande confirmée !
          </motion.h1>
          <motion.p
            className="mt-2 max-w-md text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Merci pour votre achat. Un email de confirmation vous a été envoyé.
            Votre commande sera traitée dans les plus brefs délais.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/#produits"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25"
            >
              <ArrowLeft className="h-4 w-4" />
              Continuer mes achats
            </Link>
          </motion.div>
        </motion.div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      {/* ===== Bouton Retour ===== */}
      <motion.div
        className="mt-6"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link
          href="/#produits"
          className="group inline-flex items-center gap-2 rounded-full glass-light px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Retour aux produits
        </Link>
      </motion.div>

      {/* ===== En-tête de page ===== */}
      <motion.div
        className="mt-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Validation de la <span className="text-gradient">commande</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Vérifiez vos informations et confirmez votre paiement.
        </p>
      </motion.div>

      {/* ===== Mise en page 2 colonnes (desktop) / empilée (mobile) ===== */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* ===== Colonne de Gauche : Formulaire (3/5 de la largeur) ===== */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <form onSubmit={handleConfirmOrder} className="flex flex-col gap-6">
            {/* ===== Section 1 : Informations personnelles & Livraison ===== */}
            <motion.div
              className="rounded-3xl glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">
                    Informations & Livraison
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Où devons-nous livrer votre commande ?
                  </p>
                </div>
              </div>

              {/* Grille de champs responsive */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Object.entries(formFields).map(([name, config], i) => {
                  const value = form[name];
                  const isTouched = touched[name];
                  const isValid = isFieldValid(name, value);
                  // Bordure verte si rempli et valide, rouge si touché et invalide
                  const borderClass = !isTouched
                    ? 'border-border/50'
                    : isValid
                    ? 'border-emerald-500/50'
                    : 'border-red-500/50';

                  return (
                    <motion.div
                      key={name}
                      className="flex flex-col gap-1.5"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.05 }}
                    >
                      <label
                        htmlFor={name}
                        className="text-sm font-medium text-foreground"
                      >
                        {config.label}
                      </label>
                      <input
                        id={name}
                        type={config.type}
                        required={config.required}
                        value={value}
                        onChange={(e) => handleFormChange(name, e.target.value)}
                        onBlur={() => setTouched((prev) => ({ ...prev, [name]: true }))}
                        placeholder={config.placeholder}
                        className={`h-12 rounded-xl border bg-background/50 px-4 text-sm outline-none backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground ${borderClass} ${
                          isValid && isTouched
                            ? 'focus:border-emerald-500'
                            : 'focus:border-primary'
                        }`}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* ===== Section 2 : Méthode de paiement ===== */}
            <motion.div
              className="rounded-3xl glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">
                    Méthode de paiement
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Choisissez votre mode de paiement préféré.
                  </p>
                </div>
              </div>

              {/* ===== Sélecteur de méthode de paiement ===== */}
              <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Option : Carte bancaire */}
                <motion.button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center gap-3 rounded-xl border-2 p-4 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                      : 'border-border/40 opacity-60 hover:opacity-100'
                  }`}
                  whileTap={{ scale: 0.97 }}
                >
                  <CreditCard className="h-6 w-6 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    Carte bancaire
                  </span>
                  {paymentMethod === 'card' && (
                    <CheckCircle2 className="ml-auto h-5 w-5 text-primary" />
                  )}
                </motion.button>

                {/* Option : Paiement à la livraison */}
                <motion.button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-center gap-3 rounded-xl border-2 p-4 transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                      : 'border-border/40 opacity-60 hover:opacity-100'
                  }`}
                  whileTap={{ scale: 0.97 }}
                >
                  <Wallet className="h-6 w-6 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    Paiement à la livraison
                  </span>
                  {paymentMethod === 'cod' && (
                    <CheckCircle2 className="ml-auto h-5 w-5 text-primary" />
                  )}
                </motion.button>
              </div>

              {/* ===== Champs de la carte bancaire (affichés si 'card' est sélectionné) ===== */}
              <AnimatePresence>
                {paymentMethod === 'card' && (
                  <motion.div
                    className="flex flex-col gap-4"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Aperçu visuel de la carte */}
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-accent p-5 shadow-xl shadow-primary/20">
                      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                      <div className="relative z-10">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-primary-foreground/80">
                            TechStore Pay
                          </span>
                          <div className="flex gap-1">
                            <div className="h-6 w-6 rounded-full bg-white/20" />
                            <div className="h-6 w-6 -ml-3 rounded-full bg-white/30" />
                          </div>
                        </div>
                        <p className="mt-4 font-mono text-lg tracking-widest text-primary-foreground">
                          {card.number || '•••• •••• •••• ••••'}
                        </p>
                        <div className="mt-4 flex items-center justify-between">
                          <div>
                            <p className="text-xs text-primary-foreground/60">
                              Expire
                            </p>
                            <p className="text-sm font-medium text-primary-foreground">
                              {card.expiry || 'MM/AA'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-primary-foreground/60">
                              CVC
                            </p>
                            <p className="text-sm font-medium text-primary-foreground">
                              {card.cvc ? '•••' : '•••'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Champs de saisie de la carte */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Numéro de carte (pleine largeur) */}
                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <label className="text-sm font-medium text-foreground">
                          Numéro de carte
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength="19"
                          value={card.number}
                          onChange={(e) =>
                            handleCardChange('number', formatCardNumber(e.target.value))
                          }
                          placeholder="1234 5678 9012 3456"
                          className="h-12 rounded-xl border border-border/50 bg-background/50 px-4 text-sm font-mono outline-none backdrop-blur-md transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground"
                        />
                      </div>

                      {/* Date d'expiration */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-foreground">
                          Date d'expiration
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength="5"
                          value={card.expiry}
                          onChange={(e) =>
                            handleCardChange('expiry', formatExpiry(e.target.value))
                          }
                          placeholder="MM/AA"
                          className="h-12 rounded-xl border border-border/50 bg-background/50 px-4 text-sm font-mono outline-none backdrop-blur-md transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground"
                        />
                      </div>

                      {/* CVC */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-foreground">
                          CVC
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength="3"
                          value={card.cvc}
                          onChange={(e) =>
                            handleCardChange('cvc', e.target.value.replace(/\D/g, ''))
                          }
                          placeholder="123"
                          className="h-12 rounded-xl border border-border/50 bg-background/50 px-4 text-sm font-mono outline-none backdrop-blur-md transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Message si paiement à la livraison */}
              <AnimatePresence>
                {paymentMethod === 'cod' && (
                  <motion.div
                    className="rounded-xl glass-light p-4"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-sm text-muted-foreground">
                      Vous paierez en espèces ou par carte à la réception de votre
                      commande. Frais supplémentaire de 2€ pour ce service.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* ===== Bouton de confirmation (mobile — aussi visible en bas du formulaire) ===== */}
            <motion.button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent py-4 text-base font-bold text-primary-foreground shadow-xl shadow-primary/30"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <Lock className="h-5 w-5" />
              Confirmer et Payer
            </motion.button>
          </form>
        </motion.div>

        {/* ===== Colonne de Droite : Récapitulatif de la commande (2/5 de la largeur) ===== */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        >
          {/* Boîte collante (sticky) qui reste visible pendant le défilement */}
          <div className="sticky top-24 rounded-3xl glass-card p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-foreground">
              <ShoppingBag className="h-5 w-5 text-primary" />
              Récapitulatif
            </h2>

            {/* ===== Liste des articles ===== */}
            <div className="custom-scrollbar max-h-64 flex-col gap-3 overflow-y-auto">
              {items.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl glass-light p-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  {/* Image miniature */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-12 w-12 shrink-0 rounded-lg object-cover"
                  />
                  {/* Titre + quantité */}
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Quantité : {item.quantity}
                    </p>
                  </div>
                  {/* Prix */}
                  <span className="text-sm font-bold text-foreground whitespace-nowrap">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* ===== Calcul des totaux ===== */}
            <div className="mt-5 flex flex-col gap-2 border-t border-border/40 pt-5">
              {/* Sous-total */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Sous-total</span>
                <span className="text-sm font-semibold text-foreground">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              {/* Frais de livraison */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Frais de livraison
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {shipping === 0 ? (
                    <span className="text-emerald-500">Gratuit</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>

              {/* Message de livraison gratuite */}
              {shipping > 0 && (
                <p className="rounded-lg bg-primary/10 px-3 py-2 text-xs text-primary">
                  Plus que {formatPrice(FREE_SHIPPING_THRESHOLD - totalPrice)} pour
                  la livraison gratuite !
                </p>
              )}

              {/* Total général en gros et en gras */}
              <div className="mt-3 flex items-center justify-between border-t border-border/40 pt-3">
                <span className="text-base font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-gradient">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            {/* ===== Bouton "Confirmer et Payer" (desktop) ===== */}
            <motion.button
              onClick={handleConfirmOrder}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent py-4 text-base font-bold text-primary-foreground shadow-xl shadow-primary/30"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <Lock className="h-5 w-5" />
              Confirmer et Payer
            </motion.button>

            {/* Indicateur de sécurité */}
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Paiement sécurisé · Vos données sont protégées
            </div>
          </div>
        </motion.div>
      </div>
    </SiteLayout>
  );
}

// ===== Fonctions utilitaires de formatage de carte bancaire =====

// Formate le numéro de carte avec des espaces tous les 4 chiffres
function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

// Formate la date d'expiration au format MM/AA
function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}
