import { createClient } from '@supabase/supabase-js'

const supabaseUrl = sb_publishable_6o7cIgrHI_oWSgDT5P4OKg_hrUPjnjl
const supabaseKey = sb_secret_2N8A-jV14An58vKzPK2bnQ_jBtCpPS3``

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)