'use client';

import styles from './ReservationHeader.module.css';

/**
 * ReservationHeader organism — displays the top section of the card:
 * Icon, Title, and Subtitle.
 */
export default function ReservationHeader() {
    return (
        <header className={styles.header}>
            <div className={styles.iconWrapper}>
                <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.chefIcon}
                >
                    <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
                    <line x1="6" y1="17" x2="18" y2="17" />
                </svg>
            </div>
            <h1 className={styles.title}>Table Reservation</h1>
            <p className={styles.subtitle}>
                Book your perfect dining experience in just a few steps.
            </p>
        </header>
    );
}
