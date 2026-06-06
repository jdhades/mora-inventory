import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_API_KEY_PUBLIC;

if (!supabaseKey || !supabaseUrl) {
  throw new Error(
    'Falta SUPABASE_API_KEY_PUBLIC. Copiá .env.example a .env y completá la key anon. o Falta SUPABASE_URL'
  );
}

const supabase = createClient(supabaseUrl, supabaseKey);


export default function useSupabase() {
  return { supabase };
}
