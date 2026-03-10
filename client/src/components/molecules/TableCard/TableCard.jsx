'use client';

import Badge from '@/components/atoms/Badge/Badge';
import styles from './TableCard.module.css';

/**
 * TableCard molecule — Selectable card for choosing a table in Step 2.
 *
 * @param {string} id - unique identifier for the table
 * @param {string} name - e.g. "Table 1"
 * @param {number} capacity - number of seats
 * @param {string} location - e.g. "By the window"
 * @param {'premium' | 'vip' | 'exclusive' | null} badgeVariant
 * @param {string} badgeText
 * @param {boolean} isSelected
 * @param {function} onSelect - callback(id)
 */
export default function TableCard({
    id,
    name,
    capacity,
    location,
    badgeVariant,
    badgeText,
    isSelected = false,
    onSelect,
}) {
    return (
        <button
            type="button"
            className={`${styles.card} ${isSelected ? styles.selected : ''}`}
            onClick={() => onSelect?.(id)}
            aria-pressed={isSelected}
        >
            <div className={styles.iconCol}>
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    {/* Conceptual table icon */}
                    <rect x="3" y="8" width="18" height="4" rx="1" />
                    <line x1="5" y1="12" x2="5" y2="20" />
                    <line x1="19" y1="12" x2="19" y2="20" />
                    <path d="M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
                </svg>
            </div>

            <div className={styles.detailsCol}>
                <div className={styles.headerRow}>
                    <span className={styles.name}>{name}</span>
                    {badgeVariant && badgeText && (
                        <Badge variant={badgeVariant}>{badgeText}</Badge>
                    )}
                </div>

                <div className={styles.infoRow}>
                    <span className={styles.capacity}>Capacity: {capacity} seats</span>
                    <span className={styles.dotSeparator}>•</span>
                    <span className={styles.location}>{location}</span>
                </div>
            </div>
        </button>
    );
}
