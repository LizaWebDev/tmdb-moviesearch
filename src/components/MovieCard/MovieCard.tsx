import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { toggleFavorite } from '../../store/slices/favoritesSlice';
import { Movie } from '../../api/zodSchemas';
import { IconButton, Chip } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import styles from './MovieCard.module.css';

interface Props {
    movie: Movie;
}

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const PLACEHOLDER = 'https://placehold.co/300x450?text=No+Poster';

const MovieCard: React.FC<Props> = ({ movie }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const favorites = useSelector((state: RootState) => state.favorites.movies);
    const isFavorite = favorites.some((f) => f.id === movie.id);

    const handleToggleFavorite = (e: React.MouseEvent) => {
        e.stopPropagation();
        dispatch(toggleFavorite({
            id: movie.id,
            title: movie.title,
            posterUrl: movie.poster_path,
            voteAverage: movie.vote_average,
        }));
    };

    return (
        <div className={styles.card} onClick={() => navigate(`/movie/${movie.id}`)}>
            <img
                src={movie.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : PLACEHOLDER}
                alt={movie.title}
                className={styles.poster}
            />
            <div className={styles.info}>
                <h3 className={styles.title}>{movie.title}</h3>
                <div className={styles.rating}>
                    <Chip
                        label={movie.vote_average.toFixed(1)}
                        color={movie.vote_average >= 7 ? 'success' : movie.vote_average >= 5 ? 'warning' : 'error'}
                        size="small"
                    />
                </div>
                <IconButton onClick={handleToggleFavorite} size="small" className={styles.favBtn}>
                    {isFavorite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
                </IconButton>
            </div>
        </div>
    );
};

export default MovieCard;