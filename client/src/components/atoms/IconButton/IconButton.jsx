'use client';

import styles from './IconButton.module.css';

/**
 * IconButton atom — circular button for +/- controls.
 *
 * @param {'add' | 'remove'} icon
 * @param {'sm' | 'md'} size
 * @param {boolean} disabled
 * @param {function} onClick
 * @param {string} ariaLabel
 */
export default function IconButton({
    icon = 'add',
    size = 'md',
    disabled = false,
    onClick,
    ariaLabel,
    ...props
}) {
    return (
        <button
            className={`${styles.iconButton} ${styles[size]} ${disabled ? styles.disabled : ''}`}
            onClick={onClick}
            disabled={disabled}
            aria-label={ariaLabel}
            type="button"
            {...props}
        >
            <span className={styles.iconInner}>
                {icon === 'add' ? (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                ) : (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                )}
            </span>
        </button>
    );
}
