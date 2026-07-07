import { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const ThemeContext = createContext(undefined);

/**
 * Resolve the initial theme before React mounts to avoid a flash of the wrong theme.
 * Reads localStorage key 'theme', falls back to OS prefers-color-scheme.
 * @returns {'light' | 'dark'}
 */
function getInitialTheme() {
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // localStorage unavailable — fall through to media query.
  }

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }

  return 'light';
}

/**
 * Apply the theme class to the document root.
 * @param {'light' | 'dark'} theme
 */
function applyThemeClass(theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

/**
 * ThemeProvider — wraps the app with theme context.
 *
 * - Reads the saved theme from localStorage (key 'theme').
 * - Falls back to OS prefers-color-scheme via window.matchMedia.
 * - Applies the 'dark' class on document.documentElement before first paint.
 * - Provides { theme, toggleTheme } via context.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Apply the initial theme class on mount (before first paint).
  useEffect(() => {
    applyThemeClass(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the document class in sync whenever theme changes.
  useEffect(() => {
    applyThemeClass(theme);
  }, [theme]);

  /**
   * Toggle between 'light' and 'dark', persist to localStorage,
   * and update the document class.
   */
  function toggleTheme() {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('theme', next);
      } catch {
        // localStorage write failed — theme still toggles in memory.
      }
      return next;
    });
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

/**
 * Custom hook to consume the theme context.
 * @returns {{ theme: 'light' | 'dark', toggleTheme: () => void }}
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export default ThemeContext;
