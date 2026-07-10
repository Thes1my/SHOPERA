// ===== Client Supabase — Architecture préparée pour une activation future =====
// Ce module est prêt à être utilisé : il suffit de décommenter et configurer les variables d'environnement.
// @supabase/supabase-js est déjà installé dans le projet.
//
// Pour activer la connexion :
// 1. Ajoutez NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY dans .env.local
// 2. Décommentez le bloc ci-dessous
// 3. Remplacez les données simulées dans lib/products.js par des requêtes Supabase

/*
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
*/

// Placeholder export pour éviter les erreurs d'import tant que Supabase n'est pas activé
export const supabase = null;

// Fonction utilitaire pour récupérer les produits depuis Supabase (à activer plus tard)
export async function fetchProducts() {
  /*
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
  */
  return [];
}
