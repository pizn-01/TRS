'use client';

import styles from './AlertMessage.module.css';

/**
 * AlertMessage molecule — red inline banner indicating errors/conflicts.
 *
 * @param {string} message - Primary alert text
 * @param {string} actionLabel - Optional text for an inline action button
 * @param {function} onAction - Optional callback for the action
 */
export default function AlertMessage({ message, actionLabel, onAction }) {
    if (!message) return null;

    return (
        <div className={styles.alert} role="alert">
            <div className={styles.content}>
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.icon}
                >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span className={styles.message}>{message}</span>
            </div>

            {actionLabel && onAction && (
                <button type="button" className={styles.actionBtn} onClick={onAction}>
                    {actionLabel}
                </button>
            )}
        </div>
    );
}
