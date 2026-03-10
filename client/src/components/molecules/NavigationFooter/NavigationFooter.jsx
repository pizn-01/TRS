'use client';

import Button from '@/components/atoms/Button/Button';
import Dot from '@/components/atoms/Dot/Dot';
import styles from './NavigationFooter.module.css';

/**
 * NavigationFooter molecule — Back/Next buttons + page dots.
 *
 * @param {function} onBack
 * @param {function} onNext
 * @param {number} currentStep - 1-based
 * @param {number} totalDots - number of page dots
 * @param {boolean} backDisabled
 * @param {boolean} nextDisabled
 * @param {string} nextLabel
 * @param {string} backLabel
 */
export default function NavigationFooter({
    onBack,
    onNext,
    currentStep = 1,
    totalDots = 3,
    backDisabled = false,
    nextDisabled = false,
    nextLabel = 'Next',
    backLabel = 'Back',
}) {
    return (
        <div className={styles.footer}>
            <Button
                variant="secondary"
                size="md"
                onClick={onBack}
                disabled={backDisabled}
            >
                {backLabel}
            </Button>

            <div className={styles.dots}>
                {Array.from({ length: totalDots }, (_, i) => (
                    <Dot key={i} active={i === currentStep - 1} color="gold" />
                ))}
            </div>

            <Button
                variant="primary"
                size="md"
                onClick={onNext}
                disabled={nextDisabled}
            >
                {nextLabel}
            </Button>
        </div>
    );
}
