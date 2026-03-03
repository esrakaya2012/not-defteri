import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://plxjpmdrwoxlkamttapn.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBseGpwbWRyd294bGthbXR0YXBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIzOTE2NTgsImV4cCI6MjA4Nzk2NzY1OH0.IjouASo3zjmiX0Pg6v1Zi_1Eh13P_vu60lApcYrc6xY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)