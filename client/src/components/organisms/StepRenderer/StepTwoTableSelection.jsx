'use client';

import { useReservation } from '@/context/ReservationContext';
import styles from './StepTwoTableSelection.module.css';
import TableCard from '@/components/molecules/TableCard/TableCard';

const TABLES = [
    { id: 't1', category: 'Window', name: 'Table 1', capacity: 2, location: 'By the window', badgeVariant: 'premium', badgeText: 'Premium (+$10)' },
    { id: 't2', category: 'Window', name: 'Table 2', capacity: 2, location: 'By the window', badgeVariant: 'vip', badgeText: 'VIP (+$20)' },
    { id: 't3', category: 'Main Dining', name: 'Table 3', capacity: 4, location: 'Near the bar', badgeVariant: null, badgeText: null },
    { id: 't4', category: 'Main Dining', name: 'Table 4', capacity: 4, location: 'Center hall', badgeVariant: 'exclusive', badgeText: 'Exclusive (+$15)' },
    { id: 't5', category: 'Outdoor', name: 'Table 5', capacity: 6, location: 'Patio area', badgeVariant: null, badgeText: null },
    { id: 't6', category: 'Outdoor', name: 'Table 6', capacity: 6, location: 'Patio area', badgeVariant: null, badgeText: null },
];

export default function StepTwoTableSelection() {
    const { data, updateData } = useReservation();
    const selectedTableId = data.tableId;

    // Group tables by category
    const categories = ['Window', 'Main Dining', 'Outdoor'];

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Choose Your Table</h3>
            <p className={styles.subtitle}>Select from our available tables</p>

            {categories.map(category => {
                const categoryTables = TABLES.filter(t => t.category === category);
                if (categoryTables.length === 0) return null;

                return (
                    <div key={category} className={styles.categorySection}>
                        <h4 className={styles.categoryTitle}>{category}</h4>
                        <div className={styles.grid}>
                            {categoryTables.map(table => (
                                <TableCard
                                    key={table.id}
                                    {...table}
                                    isSelected={selectedTableId === table.id}
                                    onSelect={(id) => updateData({ tableId: id })}
                                />
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
