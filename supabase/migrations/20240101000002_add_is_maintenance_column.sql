-- Migration: ajoute la colonne `is_maintenance` à la table `store_settings`.
--
-- Sert le "Mode Maintenance" activé depuis la page admin
-- (src/app/admin/settings/page.tsx -> handleSave envoie `is_maintenance`).
-- Le middleware (src/middleware.ts -> checkMaintenanceMode()) lit cette colonne
-- et redirige les visiteurs vers /maintenance tant qu'elle vaut `true`.
--
-- La politique RLS existante `public can read store settings` (for select using (true))
-- autorise la lecture publique de la colonne depuis le middleware.

alter table if exists public.store_settings
  add column if not exists is_maintenance boolean not null default false;

-- La trigger existante `store_settings_updated_at` rafraîchit `updated_at`
-- automatiquement à chaque upsert depuis l'admin.
