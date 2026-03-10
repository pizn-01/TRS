'use client';

import { useState } from 'react';
import { useReservation } from '@/context/ReservationContext';
import ReservationCard from '@/components/organisms/ReservationCard/ReservationCard';
import ReservationHeader from '@/components/organisms/ReservationHeader/ReservationHeader';
import ProgressBar from '@/components/molecules/ProgressBar/ProgressBar';
import NavigationFooter from '@/components/molecules/NavigationFooter/NavigationFooter';
import StepRenderer from '@/components/organisms/StepRenderer/StepRenderer';
import WaitlistModal from '@/components/organisms/WaitlistModal/WaitlistModal';
import PaymentFailedModal from '@/components/organisms/PaymentFailedModal/PaymentFailedModal';
import GuestLandingOverlay from '@/components/organisms/GuestLandingOverlay/GuestLandingOverlay';

export default function ReservationPage() {
    const [showLanding, setShowLanding] = useState(true);

    const {
        step,
        nextStep,
        prevStep,
        isSuccess,
        confirmBooking,
        totalSteps,
        flowType
    } = useReservation();

    const handleNext = async () => {
        if (step === totalSteps) {
            // Trigger the dummy booking flow on the final step
            await confirmBooking();
        } else {
            nextStep();
        }
    };

    if (showLanding) {
        return <GuestLandingOverlay onStart={() => setShowLanding(false)} />;
    }

    return (
        <ReservationCard>
            {/* Edge Case Modals */}
            <WaitlistModal />
            <PaymentFailedModal />

            {/* Hide Header, Progress, and Footer if on Success view */}
            {!isSuccess && (
                <>
                    <ReservationHeader />
                    <ProgressBar currentStep={step} totalSteps={totalSteps} />
                </>
            )}

            <main style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
                <StepRenderer />
            </main>

            {!isSuccess && (
                <NavigationFooter
                    onBack={prevStep}
                    onNext={handleNext}
                    currentStep={step}
                    totalDots={totalSteps > 1 ? totalSteps - 1 : 1}
                    backDisabled={step === 1}
                    nextLabel={step === totalSteps ? 'Pay And Confirm Reservation' : 'Next'}
                />
            )}
        </ReservationCard>
    );
}
