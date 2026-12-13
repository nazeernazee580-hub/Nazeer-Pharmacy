import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);
const SESSION_KEY = 'medicare_plus_session';

function readStoredUser() {
  try {
    const local = window.localStorage.getItem(SESSION_KEY);
    if (local) return JSON.parse(local);
    const sess = window.sessionStorage.getItem(SESSION_KEY);
    if (sess) return JSON.parse(sess);
  } catch {
    // ignore
  }
  return null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const persistUser = useCallback((userData, remember = true) => {
    setUser(userData);
    try {
      window.localStorage.removeItem(SESSION_KEY);
      window.sessionStorage.removeItem(SESSION_KEY);
      if (userData) {
        const serialized = JSON.stringify(userData);
        if (remember) {
          window.localStorage.setItem(SESSION_KEY, serialized);
        } else {
          window.sessionStorage.setItem(SESSION_KEY, serialized);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const login = useCallback(
    ({ email, remember = true }) => {
      const namePart = (email || 'Pharmacist').split('@')[0];
      const formattedName = namePart
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

      const sessionUser = {
        id: `usr-${Date.now()}`,
        name: formattedName || 'Dr. Priya Sharma',
        pharmacyName: 'Nazeer Pharmacy',
        email: email.trim(),
        phone: '+91 98765 43210',
        licenseNo: 'DL-MH-2024-88412',
        role: 'Chief Pharmacist',
        loggedInAt: new Date().toISOString(),
      };
      persistUser(sessionUser, remember);
      return sessionUser;
    },
    [persistUser]
  );

  const signup = useCallback(
    ({ name, pharmacyName, email, phone }) => {
      const sessionUser = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        pharmacyName: pharmacyName.trim() || 'Nazeer Pharmacy Partner',
        email: email.trim(),
        phone: phone.trim(),
        licenseNo: 'DL-IN-2025-44190',
        role: 'Licensed Pharmacist',
        loggedInAt: new Date().toISOString(),
      };
      persistUser(sessionUser, true);
      return sessionUser;
    },
    [persistUser]
  );

  const logout = useCallback(() => {
    persistUser(null, true);
  }, [persistUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
