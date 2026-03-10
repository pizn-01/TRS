'use client';

import styles from './PaymentMethod.module.css';

/**
 * PaymentMethod molecule — Selectable buttons for payment providers.
 *
 * @param {string} method - 'apple' | 'google' | 'stripe'
 * @param {boolean} isSelected
 * @param {function} onSelect - callback(method)
 */
export default function PaymentMethod({ method, isSelected = false, onSelect }) {
    // Config map for different payment methods
    const config = {
        apple: {
            label: 'Apple Pay',
            // Simplified SVG placeholder for Apple Pay
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                </svg>
            )
        },
        google: {
            label: 'Google Pay',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                </svg>
            )
        },
        stripe: {
            label: 'Pay with stripe',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
            )
        }
    };

    const { label, icon } = config[method] || config.stripe;

    return (
        <button
            type="button"
            className={`${styles.paymentBtn} ${isSelected ? styles.selected : ''}`}
            onClick={() => onSelect?.(method)}
            aria-pressed={isSelected}
        >
            <span className={styles.icon}>{icon}</span>
            <span className={styles.label}>{label}</span>
        </button>
    );
}
