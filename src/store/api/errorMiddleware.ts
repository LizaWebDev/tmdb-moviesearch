import { isRejectedWithValue, Middleware } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

export const rtkQueryErrorLogger: Middleware = () => (next) => (action) => {
    if (isRejectedWithValue(action)) {
        const payload = action.payload as any;
        const status = payload?.status;

        if (status === 'FETCH_ERROR') {
            toast.error('Network error. Please check your internet connection.');
        } else if (status === 401 || status === 403) {
            toast.error('Invalid API token. Authorization failed.');
        } else if (status === 404) {
            toast.error('Requested resource not found (404).');
        } else if (payload?.data?.name === 'ZodError') {
            toast.error('Data validation error. Unexpected server response.');
        } else {
            toast.error(`Error ${status || ''}: Something went wrong.`);
        }
    }
    return next(action);
};