import { createContext, useContext, useEffect, useState } from 'react';

const AUTH_STORAGE_KEY = 'tola_auth_v1';
const ORDERS_STORAGE_KEY = 'tola_orders_v1';

const AuthContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJson(AUTH_STORAGE_KEY, null));
  const [orders, setOrders] = useState(() => readJson(ORDERS_STORAGE_KEY, []));

  useEffect(() => {
    try {
      if (user) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  const login = ({ email, name }) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    const derivedName =
      (name || '').trim() ||
      normalizedEmail.split('@')[0]?.replace(/[._-]+/g, ' ') ||
      'Tola Shopper';

    const sessionUser = {
      id: `usr_${Date.now()}`,
      name: derivedName,
      email: normalizedEmail,
    };
    setUser(sessionUser);
    return sessionUser;
  };

  const signup = ({ name, email }) => login({ name, email });

  const logout = () => setUser(null);

  const recordOrder = (orderPayload) => {
    const order = {
      id: `TOLA-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
      customerEmail: user?.email || orderPayload.email || 'guest@tola.local',
      ...orderPayload,
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        orders,
        login,
        signup,
        logout,
        recordOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}