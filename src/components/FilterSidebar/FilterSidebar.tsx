import React, { useState, useEffect } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Typography,
    Slider,
    Button,
} from '@mui/material';
import GenreCheckboxes from '../GenreCheckboxes/GenreCheckboxes';
import styles from './FilterSidebar.module.css';

interface FilterValues {
    sort_by: string;
    'vote_average.gte': number;
    'vote_average.lte': number;
    with_genres: string; // comma separated
}

interface Props {
    filters: FilterValues;
    onFiltersChange: (filters: FilterValues) => void;
}

const initialFilters: FilterValues = {
    sort_by: 'popularity.desc',
    'vote_average.gte': 0,
    'vote_average.lte': 10,
    with_genres: '',
};

const FilterSidebar: React.FC<Props> = ({ filters, onFiltersChange }) => {
    const [localRating, setLocalRating] = useState<[number, number]>([
        filters['vote_average.gte'] || 0,
        filters['vote_average.lte'] || 10,
    ]);
    const [localGenres, setLocalGenres] = useState<number[]>(
        filters.with_genres ? filters.with_genres.split(',').map(Number) : []
    );

    const debouncedRating = useDebounce(localRating, 200);

    useEffect(() => {
        onFiltersChange({
            ...filters,
            'vote_average.gte': debouncedRating[0],
            'vote_average.lte': debouncedRating[1],
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedRating]);

    const handleSortChange = (value: string) => {
        onFiltersChange({ ...filters, sort_by: value });
    };

    const handleGenresChange = (genres: number[]) => {
        setLocalGenres(genres);
        const genreString = genres.join(',');
        onFiltersChange({ ...filters, with_genres: genreString });
    };

    const handleReset = () => {
        setLocalRating([0, 10]);
        setLocalGenres([]);
        onFiltersChange(initialFilters);
    };

    return (
        <div className={styles.sidebar}>
            <Typography variant="h6" gutterBottom>Sort By</Typography>
            <FormControl fullWidth size="small">
                <InputLabel>Sort</InputLabel>
                <Select
                    value={filters.sort_by}
                    label="Sort"
                    onChange={(e) => handleSortChange(e.target.value as string)}
                >
                    <MenuItem value="popularity.desc">Popularity Descending</MenuItem>
                    <MenuItem value="popularity.asc">Popularity Ascending</MenuItem>
                    <MenuItem value="vote_average.desc">Rating Descending</MenuItem>
                    <MenuItem value="vote_average.asc">Rating Ascending</MenuItem>
                    <MenuItem value="release_date.desc">Release Date Descending</MenuItem>
                    <MenuItem value="release_date.asc">Release Date Ascending</MenuItem>
                    <MenuItem value="title.asc">Title A-Z</MenuItem>
                    <MenuItem value="title.desc">Title Z-A</MenuItem>
                </Select>
            </FormControl>

            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Rating</Typography>
            <Slider
                value={localRating}
                onChange={(_, newValue) => setLocalRating(newValue as [number, number])}
                valueLabelDisplay="auto"
                min={0}
                max={10}
                step={0.1}
            />
            <div className={styles.ratingValues}>
                <span>{localRating[0]}</span>
                <span>{localRating[1]}</span>
            </div>

            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Genres</Typography>
            <GenreCheckboxes selectedGenres={localGenres} onGenreChange={handleGenresChange} />

            <Button
                variant="outlined"
                color="secondary"
                onClick={handleReset}
                sx={{ mt: 2 }}
                fullWidth
            >
                Reset Filters
            </Button>
        </div>
    );
};

export default FilterSidebar;