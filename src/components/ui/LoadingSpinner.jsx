import PropTypes from 'prop-types';

const sizeClasses = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-10 w-10 border-[3px]',
};

/**
 * Animated loading spinner — minimalist, single-accent.
 * Uses border-t-primary-600 for the spinning arc on a transparent ring.
 */
export function LoadingSpinner({ size = 'md', className = '' }) {
  return (
    <div
      className={`inline-block rounded-full animate-spin border-neutral-200 dark:border-neutral-700 border-t-primary-600 ${sizeClasses[size]} ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}

LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
};
