'use client';

import { useReservation } from '@/context/ReservationContext';
import styles from './GuestLandingOverlay.module.css';
import Button from '@/components/atoms/Button/Button';
import Input from '@/components/atoms/Input/Input';

export default function GuestLandingOverlay({ onStart }) {
    const { data, updateData, setFlowType, goToStep } = useReservation();

    const handleBookTable = () => {
        setFlowType('guest');
        onStart(); // hide overlay
        goToStep(1); // Start at step 1 of the guest flow
    };

    return (
        <div className={styles.overlayContainer}>
            {/* Background Image Placeholder */}
            <div className={styles.backgroundWrapper}>
                <div className={styles.imageOverlay}></div>
            </div>

            <div className={styles.content}>
                <header className={styles.header}>
                    <h2 className={styles.logo}>Logo</h2>
                    <button className={styles.loginBtn}>Login</button>
                </header>

                <main className={styles.mainLayout}>
                    <div className={styles.heroText}>
                        <h1 className={styles.welcomeTitle}>Welcome</h1>
                        <p className={styles.welcomeSubtitle}>
                            Experience authentic italian cuisine<br />
                            in an elegant atmosphere
                        </p>
                    </div>

                    <div className={styles.reservationWidget}>
                        <h3 className={styles.widgetTitle}>Reserve your table</h3>

                        <div className={styles.formGroup}>
                            <Input
                                label="Date"
                                type="date"
                                value={data.date ? new Date(data.date).toISOString().split('T')[0] : ''}
                                onChange={(e) => updateData({ date: e.target.value })}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <Input
                                label="Preferred Time"
                                type="time"
                                value={data.time || ''}
                                onChange={(e) => updateData({ time: e.target.value })}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <Input
                                label="No of Guests"
                                type="number"
                                min="1"
                                max="20"
                                value={data.guests}
                                onChange={(e) => updateData({ guests: parseInt(e.target.value) || 2 })}
                            />
                        </div>

                        <Button variant="primary" className={styles.bookBtn} onClick={handleBookTable}>
                            Book Table
                        </Button>
                    </div>
                </main>
            </div>
        </div>
    );
}
