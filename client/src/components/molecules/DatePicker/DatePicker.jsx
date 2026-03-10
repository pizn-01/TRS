'use client';

import Input from '@/components/atoms/Input/Input';
import styles from './DatePicker.module.css';

/**
 * DatePicker molecule — dark date input with calendar icon.
 *
 * @param {string} value - date value in DD/MM/YYYY format
 * @param {function} onChange
 * @param {string} label
 */
export default function DatePicker({
    value,
    onChange,
    label = 'Date',
}) {
    const calendarIcon = (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    );

    return (
        <div className={styles.datePicker}>
            <Input
                id="reservation-date"
                label={label}
                value={value}
                onChange={onChange}
                type="text"
                placeholder="DD/MM/YYYY"
                icon={calendarIcon}
                readOnly
            />
        </div>
    );
}
