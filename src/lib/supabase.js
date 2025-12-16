import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Важно: мы используем именованный экспорт (export const), а не default
export const supabase = createClient(supabaseUrl, supabaseAnonKey);