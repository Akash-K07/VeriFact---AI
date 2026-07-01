import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://dmdzbmzyxgxtnvhdvtzz.supabase.co';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_jfkSe_ncC1OzeZNK3Z54Yg_kkpioZSf';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
