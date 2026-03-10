'use client';

import styles from './TextArea.module.css';

/**
 * TextArea atom — dark-themed styled multiline input.
 *
 * @param {string} label
 * @param {string} value
 * @param {function} onChange
 * @param {string} placeholder
 * @param {number} rows
 */
export default function TextArea({
    label,
    value,
    onChange,
    placeholder,
    rows = 4,
    id,
    ...props
}) {
    return (
        <div className={styles.inputWrapper}>
            {label && (
                <label className={styles.label} htmlFor={id}>
                    {label}
                </label>
            )}
            <textarea
                id={id}
                className={styles.textarea}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                rows={rows}
                {...props}
            />
        </div>
    );
}
