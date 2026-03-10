'use client';

import { useReservation } from '@/context/ReservationContext';
import styles from './StepFourPayment.module.css';
import PaymentMethod from '@/components/molecules/PaymentMethod/PaymentMethod';
import SummaryCard from '@/components/molecules/SummaryCard/SummaryCard';

export default function StepFourPayment() {
    const { data, updateData, flowType } = useReservation();

    // Mock pricing logic for the SummaryCard based on Guest/Table choice
    const depositBase = 20.00;
    const serviceFee = 2.50;

    // Formatting date for summary display
    let formattedDate = data.date;
    if (data.date) {
        const d = new Date(data.date);
        formattedDate = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    }

    const tableDisplay = flowType === 'guest'
        ? 'Auto-assigned'
        : (data.tableId ? `Table ${data.tableId.replace('t', '')}` : 'Not selected');

    const summaryDetails = {
        date: formattedDate,
        time: data.time,
        guests: data.guests,
        table: tableDisplay,
        deposit: depositBase,
        serviceFee: serviceFee,
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Secure Your Reservation</h3>
                <p className={styles.subtitle}>Complete the payment to confirm your premium table booking.</p>
            </div>

            <div className={styles.layout}>
                {/* Left Column: Payment Options */}
                <div className={styles.paymentCol}>
                    <PaymentMethod
                        method="apple"
                        isSelected={data.paymentMethod === 'apple'}
                        onSelect={(m) => updateData({ paymentMethod: m })}
                    />
                    <PaymentMethod
                        method="google"
                        isSelected={data.paymentMethod === 'google'}
                        onSelect={(m) => updateData({ paymentMethod: m })}
                    />
                    <PaymentMethod
                        method="stripe"
                        isSelected={data.paymentMethod === 'stripe'}
                        onSelect={(m) => updateData({ paymentMethod: m })}
                    />
                </div>

                {/* Right Column: Order Summary */}
                <div className={styles.summaryCol}>
                    <SummaryCard details={summaryDetails} />
                </div>
            </div>
        </div>
    );
}
