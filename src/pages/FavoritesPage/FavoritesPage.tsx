import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import MovieCard from '../../components/MovieCard/MovieCard';
import { Movie } from '../../api/zodSchemas';
import styles from './FavoritesPage.module.css';

const FavoritesPage: React.FC = () => {
    const favorites = useSelector((state: RootState) => state.favorites.movies);

    // Преобразуем в объекты Movie для передачи в MovieCard (только нужные поля)
    const movies: Movie[] = favorites.map((fav) => ({
        id: fav.id,
        title: fav.title,
        poster_path: fav.posterUrl,
        backdrop_path: null,
        overview: '',
        release_date: '',
        vote_average: fav.voteAverage,
        genre_ids: [],
    }));

    if (movies.length === 0) {
        return <p style={{ padding: 16 }}>You have no favorite movies yet.</p>;
    }

    return (
        <div style={{ padding: 16 }}>
            <h2>Your Favorites</h2>
            <div className={styles.grid}>
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default FavoritesPage;