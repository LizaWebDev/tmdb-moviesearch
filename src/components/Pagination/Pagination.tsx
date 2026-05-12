import React from 'react';
import { Pagination as MuiPagination } from '@mui/material';

interface Props {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<Props> = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;
    return (
        <MuiPagination
            count={totalPages}
            page={currentPage}
            onChange={(_, page) => onPageChange(page)}
            color="primary"
            sx={{ display: 'flex', justifyContent: 'center', marginTop: 2 }}
        />
    );
};

export default Pagination;