'use client';

import IconButton from '@/components/atoms/IconButton/IconButton';
import styles from './GuestCounter.module.css';

/**
 * GuestCounter molecule — counter with +/- and quick-select buttons.
 *
 * @param {number} count - current guest count
 * @param {function} onIncrement
 * @param {function} onDecrement
 * @param {function} onQuickSelect - callback(number)
 * @param {number[]} quickOptions - array of quick-select values
 * @param {number} min - minimum guest count
 * @param {number} max - maximum guest count
 */
export default function GuestCounter({
    count = 2,
    onIncrement,
    onDecrement,
    onQuickSelect,
    quickOptions = [2, 4, 6, 8],
    min = 1,
    max = 20,
}) {
    return (
        <div className={styles.wrapper}>
            <label className={styles.sectionLabel}>How many people will be dining?</label>

            {/* Person Icon */}
            <div className={styles.iconRow}>
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.personIcon}
                >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                </svg>
            </div>

            {/* Counter Controls */}
            <div className={styles.counterRow}>
                <IconButton
                    icon="remove"
                    onClick={onDecrement}
                    disabled={count <= min}
                    ariaLabel="Decrease guest count"
                />

                <div className={styles.countDisplay}>
                    <span className={styles.countNumber}>{count}</span>
                </div>

                <IconButton
                    icon="add"
                    onClick={onIncrement}
                    disabled={count >= max}
                    ariaLabel="Increase guest count"
                />
            </div>

            {/* Quick Select */}
            <div className={styles.quickSelect}>
                {quickOptions.map((num) => (
                    <button
                        key={num}
                        type="button"
                        className={`${styles.quickBtn} ${count === num ? styles.activeQuick : ''}`}
                        onClick={() => onQuickSelect?.(num)}
                    >
                        {num}
                    </button>
                ))}
            </div>
        </div>
    );
}
