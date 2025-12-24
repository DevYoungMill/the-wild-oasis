import { createClient } from '@supabase/supabase-js';
export const supabaseUrl = 'https://emkunsqbhxdxduvjjmuy.supabase.co';
const supabaseKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVta3Vuc3FiaHhkeGR1dmpqbXV5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQxNTgxNzMsImV4cCI6MjA3OTczNDE3M30.LzR4MEU9DIiXbIAwMB5YuzmwwV4L4pyK2CSgTXoL9ME';
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
