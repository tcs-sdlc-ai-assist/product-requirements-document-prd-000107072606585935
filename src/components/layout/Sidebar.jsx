import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../theme/useTheme';

/**
 * Sidebar — navigation sidebar.
 *
 * Desktop: fixed-width column (w-56).
 * Mobile: off-canvas overlay with backdrop, slides in from left.
 *
 * Props:
 *   isOpen  — whether the sidebar is visible (controls mobile overlay).
 *   onClose — callback to close the sidebar (mobile overlay / backdrop click).
 */
export default function Sidebar({ isOpen, onClose }) {
  const { user, isAdmin, logout } = useAuth();
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  /** Shared NavLink className builder */
  function navLinkClass({ isActive }) {
    const base =
      'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150';
    if (isActive) {
      return `${base} bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300`;
    }
    return `${base} text-foreground-muted hover:bg-surface-raised hover:text-foreground`;
  }

  const sidebarContent = (
    <aside className="flex h-full flex-col">
      {/* Navigation links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {isAdmin ? (
          <NavLink to="/dashboard" className={navLinkClass}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            Dashboard
          </NavLink>
        ) : (
          <NavLink to="/my-posts" className={navLinkClass}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            My Posts
          </NavLink>
        )}

        <NavLink to="/new-post" className={navLinkClass}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New Post
        </NavLink>

        {isAdmin && (
          <NavLink to="/users" className={navLinkClass}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            User Management
          </NavLink>
        )}
      </nav>

      {/* Bottom section: user info + logout */}
      <div className="border-t border-border px-3 py-4 space-y-3">
        {user && (
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user.username}
              </p>
              <span
                className={`inline-block mt-0.5 text-xs font-medium px-1.5 py-0.5 rounded ${
                  isDark
                    ? 'bg-neutral-800 text-neutral-300'
                    : 'bg-neutral-100 text-neutral-600'
                }`}
              >
                {user.role}
              </span>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-foreground-muted hover:bg-surface-raised hover:text-foreground transition-colors duration-150"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar — always rendered, hidden below lg */}
      <div className="hidden lg:flex w-56 h-full border-r border-border bg-surface shrink-0">
        {sidebarContent}
      </div>

      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden transition-opacity duration-150"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Mobile off-canvas drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-56 bg-surface shadow-modal lg:hidden transform transition-transform duration-150 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </div>
    </>
  );
}
