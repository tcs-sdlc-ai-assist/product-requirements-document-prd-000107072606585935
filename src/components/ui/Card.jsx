import PropTypes from 'prop-types';

/**
 * Card — flat surface container with hairline border.
 * Optional header (title + action), body, and footer sections.
 */
export function Card({
  children,
  className = '',
  headerTitle,
  headerAction,
  footer,
}) {
  const hasHeader = headerTitle || headerAction;

  return (
    <div
      className={`bg-surface border border-border rounded-md shadow-none ${className}`}
    >
      {hasHeader && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          {headerTitle && (
            <h3 className="text-lg font-semibold text-foreground">
              {headerTitle}
            </h3>
          )}
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}

      <div className="px-6 py-5">{children}</div>

      {footer && (
        <div className="px-6 py-4 border-t border-border bg-surface-raised rounded-b-md">
          {footer}
        </div>
      )}
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  headerTitle: PropTypes.string,
  headerAction: PropTypes.node,
  footer: PropTypes.node,
};
