import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ovhdxqxdosrugdpyjouz.supabase.co';
const supabaseAnonKey = 'your-anon-key-here';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);