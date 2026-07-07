import PropTypes from 'prop-types';

const variantClasses = {
  text: 'h-4 w-full',
  title: 'h-6 w-3/4',
  avatar: 'h-10 w-10 rounded-full',
  card: 'h-32 w-full',
};

/**
 * Skeleton — loading placeholder with subtle pulse animation.
 * Matches the real layout shape so the page feels stable while loading.
 */
export function Skeleton({ variant = 'text', className = '' }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`animate-pulse bg-neutral-200 dark:bg-neutral-700 rounded ${variantClasses[variant]} ${className}`}
    />
  );
}

Skeleton.propTypes = {
  variant: PropTypes.oneOf(['text', 'title', 'avatar', 'card']),
  className: PropTypes.string,
};