'use client';

import styles from './ReservationCard.module.css';

/**
 * ReservationCard organism — Outer wrapper holding the reservation steps.
 * Applies the dark card background, border radius, and padding.
 *
 * @param {React.ReactNode} children
 */
export default function ReservationCard({ children }) {
    return (
        <div className={styles.cardWrapper}>
            <div className={styles.card}>
                {children}
            </div>
        </div>
    );
}
