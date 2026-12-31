import { createClient } from '@supabase/supabase-js'

// Public browser key only. Never put a service_role/secret key in a website.
export const supabase = createClient(
  'https://yumwvgwrlubacegbhjhq.supabase.co',
  'sb_publishable_OigtlboIsS397X7DhWft7A_K94llq6w'
)
