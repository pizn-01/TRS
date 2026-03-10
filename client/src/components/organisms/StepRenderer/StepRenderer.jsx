'use client';

import { useReservation } from '@/context/ReservationContext';
import styles from './StepRenderer.module.css';

import StepOneDetails from './StepOneDetails';
import StepTwoTableSelection from './StepTwoTableSelection';
import StepThreeContactInfo from './StepThreeContactInfo';
import StepFourPayment from './StepFourPayment';
import SuccessScreen from './SuccessScreen';

export default function StepRenderer() {
    const { step, isSuccess, flowType } = useReservation();

    if (isSuccess) {
        return (
            <div className={styles.transitionWrapper}>
                <SuccessScreen />
            </div>
        );
    }

    const renderPremiumStep = () => {
        switch (step) {
            case 1: return <StepOneDetails />;
            case 2: return <StepTwoTableSelection />;
            case 3: return <StepThreeContactInfo />;
            case 4: return <StepFourPayment />;
            default: return <StepOneDetails />;
        }
    };

    const renderGuestStep = () => {
        switch (step) {
            case 1: return <StepOneDetails />;
            case 2: return <StepThreeContactInfo />;
            case 3: return <StepFourPayment />;
            default: return <StepOneDetails />;
        }
    };

    return (
        <div className={styles.transitionWrapper} key={`${flowType}-${step}`}>
            {flowType === 'guest' ? renderGuestStep() : renderPremiumStep()}
        </div>
    );
}
