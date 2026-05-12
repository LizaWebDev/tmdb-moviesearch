import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';

const NotFoundPage: React.FC = () => {
    return (
        <div style={{ textAlign: 'center', padding: 80 }}>
            <h1>404 - Page Not Found</h1>
            <p>Oops! The page you are looking for does not exist.</p>
            <Button component={Link} to="/" variant="contained">
                Go Home
            </Button>
        </div>
    );
};

export default NotFoundPage;