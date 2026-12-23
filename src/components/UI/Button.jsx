import { LoaderCircle } from 'lucide-react';

export function Button({
  children,
  variant = 'lime',
  size = 'default',
  className = '',
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
  ...props
}) {
  const baseClasses = 'button';
  const variantClasses = {
    lime: 'button-lime',
    dark: 'button-dark',
    outline: 'button-outline',
  };
  const sizeClasses = {
    default: '',
    large: 'button-large',
    small: 'button-small',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {children}
      {loading && <LoaderCircle className="spin" size={19} />}
    </button>
  );
}

export function TextLink({ children, className = '', onClick, ...props }) {
  return (
    <a className={`text-link ${className}`} onClick={onClick} {...props}>
      {children}
    </a>
  );
}

export function IconButton({
  children,
  className = '',
  'aria-label': ariaLabel,
  onClick,
  ...props
}) {
  return (
    <button
      className={`icon-button ${className}`}
      aria-label={ariaLabel}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
