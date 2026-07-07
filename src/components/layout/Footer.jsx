import PropTypes from 'prop-types';

/**
 * Footer — simple app footer with copyright.
 * No props needed.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-3 px-6 text-center text-xs text-foreground-muted">
      &copy; {year} Blog Platform. All rights reserved.
    </footer>
  );
}

Footer.propTypes = {};
