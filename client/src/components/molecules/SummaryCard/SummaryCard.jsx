'use client';

import styles from './SummaryCard.module.css';

/**
 * SummaryCard molecule — Right-side card in Step 4 showing booking details and price.
 *
 * @param {object} details
 * @param {string} details.date
 * @param {string} details.time
 * @param {number} details.guests
 * @param {string} details.table
 * @param {number} details.deposit
 * @param {number} details.serviceFee
 */
export default function SummaryCard({ details }) {
    if (!details) return null;

    const { date, time, guests, table, deposit, serviceFee } = details;
    const total = deposit + serviceFee;

    // Format currency
    const formatCur = (num) => `$${num.toFixed(2)}`;

    return (
        <div className={styles.card}>
            <h3 className={styles.title}>Reservation Summary</h3>

            <div className={styles.section}>
                <div className={styles.row}>
                    <span className={styles.label}>Date:</span>
                    <span className={styles.value}>{date || '—'}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Time:</span>
                    <span className={styles.value}>{time || '—'}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Guest:</span>
                    <span className={styles.value}>{guests || '—'}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Table Type:</span>
                    <span className={styles.value}>{table || '—'}</span>
                </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.section}>
                <div className={styles.row}>
                    <span className={styles.label}>Table Deposit:</span>
                    <span className={styles.value}>{formatCur(deposit)}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Service Fee:</span>
                    <span className={styles.value}>{formatCur(serviceFee)}</span>
                </div>
            </div>

            <div className={`${styles.row} ${styles.totalRow}`}>
                <span className={styles.totalLabel}>Total Payable Today:</span>
                <span className={styles.totalValue}>{formatCur(total)}</span>
            </div>
        </div>
    );
}
