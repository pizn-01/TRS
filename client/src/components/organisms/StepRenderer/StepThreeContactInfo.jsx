'use client';

import { useReservation } from '@/context/ReservationContext';
import styles from './StepThreeContactInfo.module.css';
import Input from '@/components/atoms/Input/Input';
import TextArea from '@/components/atoms/TextArea/TextArea';

export default function StepThreeContactInfo() {
    const { data, updateUserInfo } = useReservation();
    const info = data.userInfo;

    const handleChange = (e) => {
        updateUserInfo({ [e.target.name]: e.target.value });
    };

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Contact Information</h3>
            <p className={styles.subtitle}>Please provide your details for the reservation</p>

            <div className={styles.formGrid}>
                <div className={styles.row}>
                    <Input
                        label="First Name"
                        name="firstName"
                        placeholder="John"
                        value={info.firstName}
                        onChange={handleChange}
                    />
                    <Input
                        label="Last Name"
                        name="lastName"
                        placeholder="Doe"
                        value={info.lastName}
                        onChange={handleChange}
                    />
                </div>

                <div className={styles.row}>
                    <Input
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="johndoe@example.com"
                        value={info.email}
                        onChange={handleChange}
                    />
                    <Input
                        label="Phone Number"
                        name="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={info.phone}
                        onChange={handleChange}
                    />
                </div>

                <TextArea
                    label="Special Request"
                    name="specialRequest"
                    placeholder="Any dietary requirements or special occasions?"
                    value={info.specialRequest}
                    onChange={handleChange}
                />
            </div>
        </div>
    );
}
