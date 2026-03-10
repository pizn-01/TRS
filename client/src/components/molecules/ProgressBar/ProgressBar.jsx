'use client';

import styles from './ProgressBar.module.css';

/**
 * ProgressBar molecule — step progress indicator.
 *
 * @param {number} currentStep - current step (1-based)
 * @param {number} totalSteps - total number of steps
 */
export default function ProgressBar({ currentStep = 1, totalSteps = 4 }) {
    const percentage = Math.round(((currentStep - 1) / (totalSteps - 1)) * 100);

    return (
        <div className={styles.wrapper}>
            <div className={styles.labels}>
                <span className={styles.stepLabel}>Step {currentStep} of {totalSteps}</span>
                <span className={styles.percentLabel}>{percentage}% Complete</span>
            </div>
            <div className={styles.track}>
                <div
                    className={styles.fill}
                    style={{ width: `${percentage}%` }}
                    role="progressbar"
                    aria-valuenow={percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                />
            </div>
        </div>
    );
}
