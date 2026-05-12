import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@mui/material';

const categories = ['popular', 'top_rated', 'upcoming', 'now_playing'] as const;

const CategoryButtons: React.FC = () => {
    const { category = 'popular' } = useParams<{ category?: string }>();
    const navigate = useNavigate();

    return (
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {categories.map((cat) => (
                <Button
                    key={cat}
                    variant={category === cat ? 'contained' : 'outlined'}
                    onClick={() => navigate(`/category/${cat}`)}
                >
                    {cat.replace('_', ' ')}
                </Button>
            ))}
        </div>
    );
};

export default CategoryButtons;