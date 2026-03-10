'use client';

import styles from './Dot.module.css';

/**
 * Dot atom — page indicator dot.
 *
 * @param {boolean} active
 * @param {'gold' | 'green'} color
 */
export default function Dot({ active = false, color = 'gold' }) {
    return (
        <span
            className={`${styles.dot} ${active ? styles.active : ''} ${styles[color]}`}
            aria-hidden="true"
        />
    );
}
