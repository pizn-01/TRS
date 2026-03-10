'use client';

import { createContext, useContext, useState } from 'react';

const ReservationContext = createContext();

const initialData = {
    date: null,
    time: null,
    guests: 2,
    tableId: null,
    userInfo: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        specialRequest: '',
    },
    paymentMethod: null,
};

export function ReservationProvider({ children }) {
    const [flowType, setFlowType] = useState('premium'); // 'premium' | 'guest'
    const [step, setStep] = useState(1);
    const [data, setData] = useState(initialData);
    const [error, setError] = useState(null);

    const totalSteps = flowType === 'guest' ? 3 : 4;

    // Core state update method
    const updateData = (updates) => {
        setData((prev) => ({ ...prev, ...updates }));
        setError(null); // clear errors on edit
    };

    const updateUserInfo = (info) => {
        setData((prev) => ({
            ...prev,
            userInfo: { ...prev.userInfo, ...info },
        }));
    };

    // Nav actions
    const nextStep = () => setStep((s) => Math.min(totalSteps, s + 1));
    const prevStep = () => setStep((s) => Math.max(1, s - 1));
    const goToStep = (s) => setStep(s);

    // Terminal states triggers
    const [isSuccess, setIsSuccess] = useState(false);
    const [showWaitlist, setShowWaitlist] = useState(false);
    const [showPaymentFailed, setShowPaymentFailed] = useState(false);

    // Final Action Dummy
    const confirmBooking = async () => {
        // Dummy network delay
        await new Promise(resolve => setTimeout(resolve, 800));

        // Simulate payment fail 20% of time for demo purposes, unless manually triggered
        if (Math.random() < 0.2) {
            setShowPaymentFailed(true);
            return false;
        }

        setIsSuccess(true);
        return true;
    };

    const value = {
        flowType,
        setFlowType,
        totalSteps,
        step,
        data,
        updateData,
        updateUserInfo,
        error,
        setError,
        nextStep,
        prevStep,
        goToStep,
        // Modals & States
        isSuccess,
        setIsSuccess,
        showWaitlist,
        setShowWaitlist,
        showPaymentFailed,
        setShowPaymentFailed,
        confirmBooking
    };

    return (
        <ReservationContext.Provider value={value}>
            {children}
        </ReservationContext.Provider>
    );
}

export function useReservation() {
    const context = useContext(ReservationContext);
    if (!context) {
        throw new Error('useReservation must be used within a ReservationProvider');
    }
    return context;
}
