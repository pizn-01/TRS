'use client';

import styles from './Input.module.css';

/**
 * Input atom — dark-themed styled input with optional icon.
 *
 * @param {string} label
 * @param {string} value
 * @param {function} onChange
 * @param {string} type
 * @param {string} placeholder
 * @param {React.ReactNode} icon — optional trailing icon element
 * @param {boolean} readOnly
 */
export default function Input({
    label,
    value,
    onChange,
    type = 'text',
    placeholder,
    icon,
    readOnly = false,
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
            <div className={styles.inputContainer}>
                <input
                    id={id}
                    className={styles.input}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    readOnly={readOnly}
                    {...props}
                />
                {icon && <span className={styles.trailingIcon}>{icon}</span>}
            </div>
        </div>
    );
}
