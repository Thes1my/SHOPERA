-- Migration: autorise le rôle `super_admin` dans la colonne `role` de `profiles`.
--
-- Permet au compte Super Admin (généré par scripts/create-super-admin.mjs) de
-- disposer de son rôle en base, utilisé par :
--   - /api/super-admin/maintenance (contrôle serveur du Mode Maintenance)
--   - src/middleware.ts -> checkIsSuperAdmin()
--
-- La contrainte existante `profiles_role_check` ne connaissait que les rôles
-- admin/commercial/customer. On la recrée en incluant `super_admin`.

alter table public.profiles
  drop constraint if exists profiles_role_check;

alter table public.profiles
  add constraint profiles_role_check
  check (role in ('super_admin', 'admin', 'commercial', 'customer'));
