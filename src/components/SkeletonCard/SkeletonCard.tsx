import React from 'react';
import { Skeleton } from '@mui/material';
import styles from './SkeletonCard.module.css';

const SkeletonCard: React.FC = () => {
    return (
        <div className={styles.card}>
            <Skeleton variant="rectangular" width={200} height={300} />
            <div className={styles.info}>
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="text" width="40%" />
            </div>
        </div>
    );
};

export default SkeletonCard;