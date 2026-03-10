'use client';

import { useReservation } from '@/context/ReservationContext';
import styles from './WaitlistModal.module.css';
import Input from '@/components/atoms/Input/Input';

export default function WaitlistModal() {
    const { data, showWaitlist, setShowWaitlist } = useReservation();

    if (!showWaitlist) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal} role="dialog" aria-modal="true">
                <div className={styles.header}>
                    <h2 className={styles.title}>Table Reservation</h2>
                    <button
                        className={styles.closeBtn}
                        onClick={() => setShowWaitlist(false)}
                        aria-label="Close modal"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <p className={styles.description}>
                    We will notify you if a table becomes available for your requested time.
                </p>

                <div className={styles.grid}>
                    {/* Readonly styled inputs for context */}
                    <div className={styles.fakeInput}>
                        <span className={styles.fakeInputLabel}>Date</span>
                        <div className={styles.fakeInputVal}>
                            <span>{data.date || '18/02/2026'}</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        </div>
                    </div>

                    <div className={styles.fakeInput}>
                        <span className={styles.fakeInputLabel}>Time</span>
                        <div className={styles.fakeInputVal}>
                            <span>{data.time || '18:30'}</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        </div>
                    </div>

                    <div className={styles.fakeInput}>
                        <span className={styles.fakeInputLabel}>Party Size</span>
                        <div className={styles.fakeInputVal}>
                            <span>{data.guests}</span>
                        </div>
                    </div>

                    <Input
                        label="Email"
                        placeholder="johndoe@example.com"
                        defaultValue={data.userInfo.email}
                    />
                </div>

                <div className={styles.actions}>
                    <button className={styles.cancelBtn} onClick={() => setShowWaitlist(false)}>
                        Cancel
                    </button>
                    <button className={styles.doneBtn} onClick={() => setShowWaitlist(false)}>
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
}
