import { createClient } from '@supabase/supabase-js';

// Cache client instance
let cachedClient = null;
let cachedConfigKey = '';

export const getSupabaseConfig = () => {
  try {
    const envUrl = process.env.REACT_APP_SUPABASE_URL || '';
    const envKey = process.env.REACT_APP_SUPABASE_ANON_KEY || '';
    const localUrl = localStorage.getItem('satha_supabase_url') || '';
    const localKey = localStorage.getItem('satha_supabase_key') || '';

    const url = (localUrl || envUrl).trim();
    const anonKey = (localKey || envKey).trim();

    return { url, anonKey };
  } catch {
    return { url: '', anonKey: '' };
  }
};

export const isSupabaseConfigured = () => {
  const { url, anonKey } = getSupabaseConfig();
  return Boolean(url && anonKey && url.startsWith('http'));
};

export const getSupabaseClient = () => {
  const { url, anonKey } = getSupabaseConfig();
  if (!url || !anonKey || !url.startsWith('http')) {
    return null;
  }

  const currentKey = `${url}::${anonKey}`;
  if (cachedClient && cachedConfigKey === currentKey) {
    return cachedClient;
  }

  try {
    cachedClient = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true
      }
    });
    cachedConfigKey = currentKey;
    return cachedClient;
  } catch (err) {
    console.warn('Failed to initialize Supabase client:', err);
    return null;
  }
};

export const saveSupabaseConfig = (url, anonKey) => {
  try {
    if (url) localStorage.setItem('satha_supabase_url', url.trim());
    else localStorage.removeItem('satha_supabase_url');

    if (anonKey) localStorage.setItem('satha_supabase_key', anonKey.trim());
    else localStorage.removeItem('satha_supabase_key');

    // Invalidate client cache
    cachedClient = null;
    cachedConfigKey = '';
    return true;
  } catch (e) {
    console.error('Error saving Supabase config:', e);
    return false;
  }
};

export const testSupabaseConnection = async (customUrl, customKey) => {
  const url = customUrl || getSupabaseConfig().url;
  const anonKey = customKey || getSupabaseConfig().anonKey;

  if (!url || !anonKey || !url.startsWith('http')) {
    return { success: false, error: 'Please enter a valid Supabase Project URL (https://...) and Anon Key.' };
  }

  try {
    const testClient = createClient(url.trim(), anonKey.trim());
    // Try pinging projects or messages table
    const { error } = await testClient.from('projects').select('id', { count: 'exact', head: true });
    
    if (error) {
      // Table might not exist yet, check error code
      if (error.code === '42P01') { // undefined_table
        return {
          success: true,
          tableWarning: true,
          message: 'Connected to Supabase! The tables are not created yet. Please execute the SQL setup script.'
        };
      }
      return { success: false, error: error.message };
    }

    return { success: true, message: 'Connected to Supabase database successfully!' };
  } catch (err) {
    return { success: false, error: err.message || 'Failed to connect to Supabase.' };
  }
};

export const SUPABASE_SCHEMA_SQL = `-- ==========================================
-- SATHASIVAM B PORTFOLIO - SUPABASE SCHEMA
-- Run this script in your Supabase SQL Editor
-- ==========================================

-- 1. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  tagline TEXT,
  "desc" TEXT,
  desc2 TEXT,
  tech TEXT[] DEFAULT '{}',
  features TEXT[] DEFAULT '{}',
  challenges TEXT[] DEFAULT '{}',
  learnings TEXT[] DEFAULT '{}',
  links TEXT,
  github TEXT,
  is_published BOOLEAN DEFAULT true,
  vercel_status TEXT DEFAULT 'READY',
  vercel_url TEXT,
  is_vercel_synced BOOLEAN DEFAULT false,
  last_deployed_at TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Certificates Table
CREATE TABLE IF NOT EXISTS public.certificates (
  id TEXT PRIMARY KEY,
  slug TEXT,
  title TEXT NOT NULL,
  institution TEXT,
  category TEXT DEFAULT 'Web Development',
  grade TEXT DEFAULT 'Verified',
  completed TEXT,
  img TEXT,
  link TEXT,
  linkedin_url TEXT,
  skills TEXT[] DEFAULT '{}',
  "desc" TEXT,
  added_via TEXT DEFAULT 'manual',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Contact Messages Table
CREATE TABLE IF NOT EXISTS public.messages (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Global Settings Table (Resume Link, Vercel status, etc.)
CREATE TABLE IF NOT EXISTS public.portfolio_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_settings ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (Recruiters & visitors can read published content)
DROP POLICY IF EXISTS "Public can view published projects" ON public.projects;
CREATE POLICY "Public can view published projects" ON public.projects
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can view certificates" ON public.certificates;
CREATE POLICY "Public can view certificates" ON public.certificates
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can view portfolio settings" ON public.portfolio_settings;
CREATE POLICY "Public can view portfolio settings" ON public.portfolio_settings
  FOR SELECT USING (true);

-- Public Insert Policy for Messages (Visitors can submit contact form)
DROP POLICY IF EXISTS "Anyone can submit a contact message" ON public.messages;
CREATE POLICY "Anyone can submit a contact message" ON public.messages
  FOR INSERT WITH CHECK (true);

-- Full Access for Anon key (Portfolio CMS Admin Management)
DROP POLICY IF EXISTS "Allow anon full access to projects" ON public.projects;
CREATE POLICY "Allow anon full access to projects" ON public.projects
  FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon full access to certificates" ON public.certificates;
CREATE POLICY "Allow anon full access to certificates" ON public.certificates
  FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon full access to messages" ON public.messages;
CREATE POLICY "Allow anon full access to messages" ON public.messages
  FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon full access to portfolio settings" ON public.portfolio_settings;
CREATE POLICY "Allow anon full access to portfolio settings" ON public.portfolio_settings
  FOR ALL USING (true) WITH CHECK (true);
`;
