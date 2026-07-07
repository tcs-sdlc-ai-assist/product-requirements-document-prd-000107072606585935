import PropTypes from 'prop-types';

const variantClasses = {
  success: 'bg-success-background text-success-foreground',
  warning: 'bg-warning-background text-warning-foreground',
  error: 'bg-error-background text-error-foreground',
  info: 'bg-info-background text-info-foreground',
  neutral: 'bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200',
};

/**
 * StatusBadge — inline pill for status labels.
 * Small, rounded-full, muted tonal background with readable foreground.
 */
export function StatusBadge({ variant = 'neutral', children }) {
  return (
    <span
      role="status"
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}

StatusBadge.propTypes = {
  variant: PropTypes.oneOf(['success', 'warning', 'error', 'info', 'neutral']),
  children: PropTypes.node.isRequired,
};