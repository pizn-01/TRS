'use client';

import { useReservation } from '@/context/ReservationContext';
import styles from './PaymentFailedModal.module.css';

export default function PaymentFailedModal() {
    const { showPaymentFailed, setShowPaymentFailed } = useReservation();

    if (!showPaymentFailed) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal} role="dialog" aria-modal="true">
                <button
                    className={styles.closeBtn}
                    onClick={() => setShowPaymentFailed(false)}
                    aria-label="Close modal"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                <div className={styles.content}>
                    <div className={styles.iconWrapper}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" fill="rgba(239, 83, 80, 0.2)" />
                            <line x1="12" y1="9" x2="12" y2="13" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                    </div>

                    <h2 className={styles.title}>Payment Unsuccessful!</h2>
                    <p className={styles.description}>
                        We couldn't process your payment. Please try again or use a different method.
                    </p>

                    <button
                        className={styles.retryBtn}
                        onClick={() => setShowPaymentFailed(false)}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        </div>
    );
}
