import { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

/**
 * Layout — main app shell.
 *
 * Composes Header, Sidebar, main content area, and Footer.
 * Manages sidebar open/close state with responsive defaults.
 *
 * Props:
 *   children — page content rendered in the main area.
 */
export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // On mount, detect screen size and set default sidebar state.
  // Desktop (>= lg): open by default. Mobile (< lg): closed by default.
  useEffect(() => {
    function handleResize() {
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      setSidebarOpen(isDesktop);
    }

    // Set initial state.
    handleResize();

    // Listen for resize to adjust when crossing the breakpoint.
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMenuToggle = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const handleSidebarClose = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={handleSidebarClose} />

      {/* Main column */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Header */}
        <Header onMenuToggle={handleMenuToggle} />

        {/* Content area */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};
