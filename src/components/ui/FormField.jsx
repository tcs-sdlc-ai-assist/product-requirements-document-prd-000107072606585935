import PropTypes from 'prop-types';

/**
 * FormField — labelled input wrapper with error display.
 * Binds label to input via htmlFor/id, announces errors via aria-describedby,
 * and marks required/invalid fields for assistive tech.
 */
export function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  required = false,
  placeholder,
  children,
  className = '',
}) {
  const fieldId = `field-${name}`;
  const errorId = `error-${name}`;
  const hasError = Boolean(error);

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-foreground"
        >
          {label}
          {required && (
            <span className="text-error-foreground ml-0.5" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {children ? (
        children
      ) : type === 'textarea' ? (
        <textarea
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          aria-required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          rows={4}
        />
      ) : (
        <input
          id={fieldId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          aria-required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
        />
      )}

      {hasError && (
        <p id={errorId} role="alert" className="text-sm text-error-foreground">
          {error}
        </p>
      )}
    </div>
  );
}

FormField.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  error: PropTypes.string,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  children: PropTypes.node,
  className: PropTypes.string,
};