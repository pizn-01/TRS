'use client';

import styles from './Badge.module.css';

/**
 * Badge atom — for displaying Premium/VIP statuses on tables.
 *
 * @param {'premium' | 'vip' | 'exclusive' | 'default'} variant
 * @param {string} children - Badge text (e.g., 'Premium (+$10)')
 */
export default function Badge({ variant = 'default', children }) {
    return (
        <span className={`${styles.badge} ${styles[variant]}`}>
            {children}
        </span>
    );
}
