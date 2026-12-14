import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabaseClient';

const AuthContext = createContext();

const mapSupabaseUserToAdmin = (user) => {
  if (!user) return null;
  return {
    id: user.id,
    name: user.user_metadata?.full_name || 'Sathasivam B',
    email: user.email || '',
    role: 'admin',
    avatar: user.user_metadata?.avatar_url || 'https://github.com/SathasivamB.png'
  };
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const syncSession = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setCurrentUser(null);
      setAuthLoading(false);
      return;
    }

    const client = getSupabaseClient();
    if (!client) {
      setCurrentUser(null);
      setAuthLoading(false);
      return;
    }

    try {
      const { data } = await client.auth.getSession();
      setCurrentUser(mapSupabaseUserToAdmin(data?.session?.user));
    } catch (err) {
      console.warn('Failed to restore Supabase auth session:', err);
      setCurrentUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    let subscription = null;
    syncSession();

    if (isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        const { data } = client.auth.onAuthStateChange((_event, session) => {
          setCurrentUser(mapSupabaseUserToAdmin(session?.user));
          setAuthLoading(false);
        });
        subscription = data?.subscription || null;
      }
    }

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [syncSession]);

  // Admin Login via Supabase Auth
  const loginAdmin = async (email, password) => {
    const cleanEmail = email?.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { success: false, error: 'Email and password are required.' };
    }

    if (!isSupabaseConfigured()) {
      return {
        success: false,
        needsSupabaseSetup: true,
        error: 'Supabase is not configured. Configure REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY (or use the setup panel below) to sign in.'
      };
    }

    const client = getSupabaseClient();
    if (!client) {
      return { success: false, error: 'Unable to initialize Supabase client. Check your URL and Anon Key.' };
    }

    try {
      const { data, error } = await client.auth.signInWithPassword({
        email: cleanEmail,
        password
      });

      if (error) {
        return { success: false, error: error.message || 'Invalid credentials.' };
      }

      const adminUser = mapSupabaseUserToAdmin(data?.user);
      setCurrentUser(adminUser);
      return { success: true, user: adminUser };
    } catch (err) {
      return { success: false, error: err.message || 'Authentication failed.' };
    }
  };

  const logout = async () => {
    try {
      if (isSupabaseConfigured()) {
        const client = getSupabaseClient();
        if (client) {
          await client.auth.signOut();
        }
      }
    } catch (err) {
      console.warn('Supabase signOut error:', err);
    } finally {
      setCurrentUser(null);
    }
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAdmin,
        authLoading,
        loginAdmin,
        logout,
        syncSession
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
