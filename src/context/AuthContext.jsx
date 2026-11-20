import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const ADMIN_STORAGE_KEY = 'satha_portfolio_auth_user';

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(ADMIN_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Replace previous random avatar with Sathasivam's GitHub avatar
        if (parsed.avatar && parsed.avatar.includes('dicebear.com/7.x/avataaars/svg?seed=Sathasivam')) {
          parsed.avatar = 'https://github.com/SathasivamB.png';
          try {
            localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(parsed));
          } catch (e) {
            console.warn(e);
          }
        }
        return parsed;
      }
      return null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(ADMIN_STORAGE_KEY);
      }
    } catch (e) {
      console.error('Failed to sync auth to localStorage', e);
    }
  }, [currentUser]);

  // Admin Login
  const loginAdmin = async (email, password) => {
    // Simulated secure credential verification
    // (Ready for backend/Supabase swap when remote DB is linked)
    if (
      (email === 'admin@satha.dev' && password === 'admin123') ||
      (email === 'sathasivamb@gmail.com' && password === 'satha2026')
    ) {
      const adminUser = {
        id: 'admin-1',
        name: 'Sathasivam B',
        email: email,
        role: 'admin',
        avatar: 'https://github.com/SathasivamB.png',
      };
      setCurrentUser(adminUser);
      return { success: true, user: adminUser };
    } else {
      return { success: false, error: 'Invalid admin credentials. Use demo credentials or your admin email.' };
    }
  };

  // Visitor / Guestbook Sign In (Simulated OAuth for GitHub / Google / Demo)
  const loginVisitor = async (provider = 'github', customName = '', customRole = '') => {
    const seed = customName || provider;
    const visitorUser = {
      id: 'visitor-' + Date.now(),
      name: customName || (provider === 'github' ? 'GitHub Developer' : 'Visiting Recruiter'),
      role: customRole || (provider === 'github' ? 'Developer' : 'Recruiter'),
      provider: provider,
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(seed)}`,
    };
    setCurrentUser(visitorUser);
    return { success: true, user: visitorUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAdmin,
        loginAdmin,
        loginVisitor,
        logout,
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
