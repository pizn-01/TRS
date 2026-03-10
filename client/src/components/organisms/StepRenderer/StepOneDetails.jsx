'use client';

import { useReservation } from '@/context/ReservationContext';
import styles from './StepOneDetails.module.css';

import DatePicker from '@/components/molecules/DatePicker/DatePicker';
import GuestCounter from '@/components/molecules/GuestCounter/GuestCounter';
import TimeSlotGrid from '@/components/molecules/TimeSlotGrid/TimeSlotGrid';
import AlertMessage from '@/components/molecules/AlertMessage/AlertMessage';
import Tooltip from '@/components/atoms/Tooltip/Tooltip';

export default function StepOneDetails() {
    const { data, updateData, setShowWaitlist } = useReservation();

    // Dummy check for edge case demonstration
    const allSlotsFull = data.date === '2026-02-18'; // Match Figma reference exactly
    const showConflict = data.date === '2026-02-17' && data.time === '17:30';

    const handleDateChange = (val) => updateData({ date: val });
    const handleTimeSelect = (val) => updateData({ time: val });

    return (
        <div className={styles.container}>
            {allSlotsFull && (
                <AlertMessage
                    message="All time slots are fully booked."
                    actionLabel="Join Waiting List"
                    onAction={() => setShowWaitlist(true)}
                />
            )}

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>When would you like to dine?</h3>
                <DatePicker value={data.date} onChange={handleDateChange} />

                <div className={styles.timeSection}>
                    <span className={styles.label}>Preferred Time</span>
                    <TimeSlotGrid
                        selectedSlot={data.time}
                        onSelect={handleTimeSelect}
                        // If the date triggers 'all slots full', we force the grid into a disabled mode.
                        // If the specific slot '17:30' triggers a conflict, we show the Tooltip over it.
                        disabled={allSlotsFull}
                        conflictSlot={showConflict ? '17:30' : null}
                    />
                </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>How many people will be dining?</h3>
                <GuestCounter
                    count={data.guests}
                    onChange={(val) => updateData({ guests: val })}
                />
            </div>
        </div>
    );
}
