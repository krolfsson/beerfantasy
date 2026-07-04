import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ?? 'https://hmzbfstnoxyqstcfivbs.supabase.co'

const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhtemJmc3Rub3h5cXN0Y2ZpdmJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxNTYzNTIsImV4cCI6MjA5ODczMjM1Mn0.-w_W40JuwsFdQGR_vmXcDAVxcO_5yAWgqZGses1G-Do'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type PlayerRow = {
  id: string
  name: string
  count: number
}
