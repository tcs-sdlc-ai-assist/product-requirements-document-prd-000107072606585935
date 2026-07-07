import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import PropTypes from 'prop-types';
import { loginUser, logoutUser, getSession, isAdmin as checkIsAdmin } from '../data/sessionManager';

const AuthContext = createContext(undefined);

/**
 * AuthProvider — wraps the app with authentication context.
 *
 * Reads the current session from localStorage on mount.
 * Provides { user, login, logout, isAuthenticated, isAdmin } via context.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const session = getSession();
    return session ? { username: session.username, role: session.role } : null;
  });

  // Keep user state in sync with localStorage (e.g. another tab logs out).
  useEffect(() => {
    function handleStorageChange(e) {
      if (e.key === 'session') {
        const session = getSession();
        setUser(session ? { username: session.username, role: session.role } : null);
      }
    }
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  /**
   * Authenticate with username + password.
   * @param {string} username
   * @param {string} password
   * @returns {{success: boolean, error?: string}}
   */
  const login = useCallback((username, password) => {
    const result = loginUser(username, password);
    if (result.success && result.data) {
      setUser({ username: result.data.username, role: result.data.role });
    }
    return result;
  }, []);

  /**
   * Log out the current user.
   */
  const logout = useCallback(() => {
    logoutUser();
    setUser(null);
  }, []);

  const isAuthenticated = user !== null;
  const isAdmin = isAuthenticated && user.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

/**
 * Custom hook to consume the auth context.
 * @returns {{ user: {username: string, role: string}|null, login: Function, logout: Function, isAuthenticated: boolean, isAdmin: boolean }}
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
