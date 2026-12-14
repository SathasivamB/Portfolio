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

export const uploadMediaToSupabase = async (file, folder = 'uploads') => {
  if (!file) return { success: false, error: 'No file selected.' };

  if (!isSupabaseConfigured()) {
    return { success: false, fallbackLocal: true, error: 'Supabase not configured.' };
  }

  const client = getSupabaseClient();
  if (!client) {
    return { success: false, fallbackLocal: true, error: 'Supabase client unavailable.' };
  }

  try {
    const cleanName = (file.name || 'image').replace(/[^a-zA-Z0-9._-]/g, '_');
    const path = `${folder}/${Date.now()}_${cleanName}`;
    const { error: uploadError } = await client.storage
      .from('portfolio-media')
      .upload(path, file, { cacheControl: '3600', upsert: true });

    if (uploadError) {
      return { success: false, fallbackLocal: true, error: uploadError.message };
    }

    const { data } = client.storage.from('portfolio-media').getPublicUrl(path);
    if (!data?.publicUrl) {
      return { success: false, fallbackLocal: true, error: 'Could not generate public URL.' };
    }

    return { success: true, url: data.publicUrl };
  } catch (err) {
    return { success: false, fallbackLocal: true, error: err.message || 'Upload failed.' };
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
  FOR SELECT USING (is_published = true OR auth.role() = 'authenticated');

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

-- Authenticated Admin Policies (Requires Supabase Auth login)
DROP POLICY IF EXISTS "Allow anon full access to projects" ON public.projects;
DROP POLICY IF EXISTS "Admin full access to projects" ON public.projects;
CREATE POLICY "Admin full access to projects" ON public.projects
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Allow anon full access to certificates" ON public.certificates;
DROP POLICY IF EXISTS "Admin full access to certificates" ON public.certificates;
CREATE POLICY "Admin full access to certificates" ON public.certificates
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Allow anon full access to messages" ON public.messages;
DROP POLICY IF EXISTS "Admin full access to messages" ON public.messages;
CREATE POLICY "Admin full access to messages" ON public.messages
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Allow anon full access to portfolio settings" ON public.portfolio_settings;
DROP POLICY IF EXISTS "Admin full access to portfolio settings" ON public.portfolio_settings;
CREATE POLICY "Admin full access to portfolio settings" ON public.portfolio_settings
  FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- 5. Storage Bucket for Project Thumbnails & Certificates
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public can view portfolio media" ON storage.objects;
CREATE POLICY "Public can view portfolio media" ON storage.objects
  FOR SELECT USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "Allow upload to portfolio media" ON storage.objects;
DROP POLICY IF EXISTS "Admin upload to portfolio media" ON storage.objects;
CREATE POLICY "Admin upload to portfolio media" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'portfolio-media' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin delete portfolio media" ON storage.objects;
CREATE POLICY "Admin delete portfolio media" ON storage.objects
  FOR DELETE USING (bucket_id = 'portfolio-media' AND auth.role() = 'authenticated');
`;
