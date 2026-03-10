'use client';

import styles from './Button.module.css';

/**
 * Button atom — supports 'primary' (gold), 'secondary' (outlined), and 'ghost' variants.
 *
 * @param {'primary' | 'secondary' | 'ghost'} variant
 * @param {'sm' | 'md' | 'lg'} size
 * @param {boolean} disabled
 * @param {boolean} fullWidth
 * @param {React.ReactNode} children
 * @param {function} onClick
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  children,
  onClick,
  type = 'button',
  ...props
}) {
  const classNames = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    disabled ? styles.disabled : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classNames}
      onClick={onClick}
      disabled={disabled}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}
