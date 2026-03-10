'use client';

import styles from './TimeSlotGrid.module.css';

/**
 * TimeSlotGrid molecule — 5-column grid of selectable time buttons.
 *
 * @param {string[]} slots - array of time strings, e.g. ['17:00', '17:30', ...]
 * @param {string} selectedSlot - currently selected time string
 * @param {function} onSelect - callback(slotString)
 */
export default function TimeSlotGrid({
    slots = [],
    selectedSlot,
    onSelect,
}) {
    return (
        <div className={styles.wrapper}>
            <label className={styles.label}>Preferred Time</label>
            <div className={styles.grid}>
                {slots.map((slot) => (
                    <button
                        key={slot}
                        type="button"
                        className={`${styles.slot} ${selectedSlot === slot ? styles.active : ''}`}
                        onClick={() => onSelect?.(slot)}
                        aria-pressed={selectedSlot === slot}
                    >
                        {slot}
                    </button>
                ))}
            </div>
        </div>
    );
}
