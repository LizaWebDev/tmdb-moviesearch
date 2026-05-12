import React from 'react';
import { useGetGenresQuery } from '../../store/api/tmdbApi';
import { Checkbox, FormControlLabel } from '@mui/material';
import styles from './GenreCheckboxes.module.css';

interface Props {
    selectedGenres: number[];
    onGenreChange: (genres: number[]) => void;
}

const GenreCheckboxes: React.FC<Props> = ({ selectedGenres, onGenreChange }) => {
    const { data: genres, isLoading } = useGetGenresQuery();

    if (isLoading) return <div>Loading genres...</div>;

    const handleToggle = (genreId: number) => {
        if (selectedGenres.includes(genreId)) {
            onGenreChange(selectedGenres.filter((id) => id !== genreId));
        } else {
            onGenreChange([...selectedGenres, genreId]);
        }
    };

    return (
        <div className={styles.genreList}>
            {genres?.map((genre: { id: number; name: string }) => (
                <FormControlLabel
                    key={genre.id}
                    control={
                        <Checkbox
                            checked={selectedGenres.includes(genre.id)}
                            onChange={() => handleToggle(genre.id)}
                            size="small"
                        />
                    }
                    label={genre.name}
                />
            ))}
        </div>
    );
};

export default GenreCheckboxes;