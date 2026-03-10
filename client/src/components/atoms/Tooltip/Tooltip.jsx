'use client';

import { useState } from 'react';
import styles from './Tooltip.module.css';

/**
 * Tooltip atom — floating UI for small contextual messages.
 *
 * @param {React.ReactNode} children - The trigger element.
 * @param {string} content - The tooltip message.
 * @param {'top' | 'bottom'} position
 */
export default function Tooltip({ children, content, position = 'bottom' }) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div
            className={styles.tooltipContainer}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
            onFocus={() => setIsVisible(true)}
            onBlur={() => setIsVisible(false)}
        >
            {children}
            {isVisible && (
                <div className={`${styles.tooltipBox} ${styles[position]}`} role="tooltip">
                    {content}
                    <div className={styles.arrow} />
                </div>
            )}
        </div>
    );
}
