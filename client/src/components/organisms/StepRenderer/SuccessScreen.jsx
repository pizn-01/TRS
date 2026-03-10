'use client';

import { useReservation } from '@/context/ReservationContext';
import styles from './SuccessScreen.module.css';

export default function SuccessScreen() {
    const { data, flowType } = useReservation();
    const { userInfo, date, time, guests, tableId } = data;

    // Format date
    let formattedDate = date;
    if (date) {
        const d = new Date(date);
        formattedDate = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    }

    const tableStr = flowType === 'guest'
        ? 'Auto-assigned'
        : (tableId ? `Table ${tableId.replace('t', '')}` : 'Not selected');

    return (
        <div className={styles.container}>
            <div className={styles.iconWrapper}>
                <svg
                    width="80"
                    height="80"
                    viewBox="0 0 80 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.successIcon}
                >
                    <circle cx="40" cy="40" r="40" fill="#6ABD8D" />
                    <path
                        d="M32 42L38 48L52 32"
                        stroke="white"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            <h2 className={styles.title}>Reservation Confirmed</h2>
            <p className={styles.subtitle}>
                We look forward to serving you! Please check your email for full confirmation details.
            </p>

            <div className={styles.card}>
                <div className={styles.row}>
                    <span className={styles.label}>Name</span>
                    <span className={styles.value}>{userInfo.firstName} {userInfo.lastName}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Party Size</span>
                    <span className={styles.value}>{guests} Guests</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Date & Time</span>
                    <span className={styles.value}>{formattedDate} • {time}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Table</span>
                    <span className={styles.value}>{tableStr}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Contact</span>
                    <span className={styles.value}>{userInfo.email}</span>
                </div>
            </div>

            <p className={styles.disclaimer}>
                Your reservation details have been sent to <strong>{userInfo.email || 'your email'}</strong>
            </p>
        </div>
    );
}
