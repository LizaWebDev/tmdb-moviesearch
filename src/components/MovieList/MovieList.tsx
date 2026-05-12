import React from 'react';
import { Movie } from '../../api/zodSchemas';
import MovieCard from '../MovieCard/MovieCard';
import styles from './MovieList.module.css';

interface Props {
    movies: Movie[];
}

const MovieList: React.FC<Props> = ({ movies }) => {
    return (
        <div className={styles.grid}>
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
};

export default MovieList;