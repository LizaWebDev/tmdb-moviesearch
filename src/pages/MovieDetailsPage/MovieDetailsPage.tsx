import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Chip } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { toast } from 'react-toastify';
import styles from './MovieDetailsPage.module.css';

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const PLACEHOLDER = 'https://placehold.co/300x450?text=No+Poster';
const API_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMDAwM2RlYzA5ZTQ3NWU5OGEyMzY5MTg3NDI3ZmJiNSIsIm5iZiI6MTc3ODU2NTAyOC44MzksInN1YiI6IjZhMDJiZmE0MGZiYTg3NDZkNTQyMTU3ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VamN-maHvw4XAeenvNbqaVSBj7HJKo1ptcYYqXPi1kc';

interface MovieData {
    id: number;
    title: string;
    poster_path: string | null;
    overview: string;
    release_date: string;
    vote_average: number;
    genres?: Array<{ id: number; name: string }>;
    runtime?: number | null;
    tagline?: string | null;
}

interface CastData {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
}

const MovieDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [movie, setMovie] = useState<MovieData | null>(null);
    const [cast, setCast] = useState<CastData[]>([]);
    const [similar, setSimilar] = useState<MovieData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMovieDetails = async () => {
            if (!id) return;

            const movieId = Number(id);
            console.log('Fetching movie with ID:', movieId);

            try {
                setLoading(true);
                setError(null);

                // Запрос деталей фильма
                console.log('Making API request to:', `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`);

                const movieResponse = await fetch(
                    `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`,
                    {
                        headers: {
                            'Authorization': `Bearer ${API_TOKEN}`,
                            'Content-Type': 'application/json',
                        },
                    }
                );

                console.log('Response status:', movieResponse.status);

                if (!movieResponse.ok) {
                    const errorData = await movieResponse.json();
                    console.error('API Error Response:', errorData);
                    throw new Error(`API Error: ${movieResponse.status} - ${errorData.status_message || 'Unknown error'}`);
                }

                const movieData = await movieResponse.json();
                console.log('Movie data received:', movieData.title);
                setMovie(movieData);

                // Запрос актёров
                const creditsResponse = await fetch(
                    `https://api.themoviedb.org/3/movie/${movieId}/credits?language=en-US`,
                    {
                        headers: {
                            'Authorization': `Bearer ${API_TOKEN}`,
                        },
                    }
                );

                if (creditsResponse.ok) {
                    const creditsData = await creditsResponse.json();
                    setCast(creditsData.cast?.slice(0, 6) || []);
                    console.log('Cast loaded:', creditsData.cast?.length, 'actors');
                }

                // Запрос похожих фильмов
                const similarResponse = await fetch(
                    `https://api.themoviedb.org/3/movie/${movieId}/similar?language=en-US&page=1`,
                    {
                        headers: {
                            'Authorization': `Bearer ${API_TOKEN}`,
                        },
                    }
                );

                if (similarResponse.ok) {
                    const similarData = await similarResponse.json();
                    setSimilar(similarData.results?.slice(0, 6) || []);
                    console.log('Similar movies loaded:', similarData.results?.length);
                }

            } catch (err) {
                console.error('Fetch error:', err);
                setError(err instanceof Error ? err.message : 'Failed to load movie');
                toast.error('Failed to load movie details');
            } finally {
                setLoading(false);
            }
        };

        fetchMovieDetails();
    }, [id]);

    // Загрузка
    if (loading) {
        return (
            <div style={{ padding: 40, textAlign: 'center' }}>
                <p>Loading movie details...</p>
                <div style={{
                    width: '100%',
                    height: 4,
                    backgroundColor: '#e0e0e0',
                    marginTop: 16,
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        width: '30%',
                        height: '100%',
                        backgroundColor: '#1976d2',
                        position: 'absolute',
                        animation: 'loading 1.5s infinite'
                    }} />
                </div>
            </div>
        );
    }

    // Ошибка или фильм не найден
    if (error || !movie) {
        return (
            <div style={{ padding: 40, textAlign: 'center' }}>
                <h2>Movie Not Found</h2>
                <p>The movie with ID "{id}" could not be loaded.</p>
                <p>Debug info: ID = {id}</p>
                {error && (
                    <div style={{
                        marginTop: 16,
                        padding: 16,
                        backgroundColor: '#ffebee',
                        borderRadius: 8,
                        textAlign: 'left',
                        maxWidth: 600,
                        margin: '16px auto'
                    }}>
                        <h4 style={{ color: '#c62828' }}>Error Details:</h4>
                        <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: '#c62828' }}>
              {error}
            </pre>
                    </div>
                )}
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate(-1)}
                    variant="contained"
                    sx={{ mt: 2 }}
                >
                    Go Back
                </Button>
            </div>
        );
    }

    // Всё хорошо - показываем фильм
    const posterUrl = movie.poster_path
        ? `${IMAGE_BASE}${movie.poster_path}`
        : PLACEHOLDER;

    const releaseYear = movie.release_date
        ? movie.release_date.split('-')[0]
        : 'N/A';

    const genres = movie.genres
        ? movie.genres.map(g => g.name).join(', ')
        : 'N/A';

    const runtime = movie.runtime
        ? `${movie.runtime} min`
        : 'N/A';

    return (
        <div className={styles.container}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate(-1)}
                sx={{ mb: 3 }}
            >
                Back
            </Button>

            <div className={styles.movieInfo}>
                <img
                    src={posterUrl}
                    alt={movie.title}
                    className={styles.poster}
                />
                <div className={styles.details}>
                    <h1 className={styles.title}>{movie.title}</h1>

                    {movie.tagline && (
                        <p className={styles.tagline}>"{movie.tagline}"</p>
                    )}

                    <div className={styles.metaInfo}>
                        <p><strong>Release Year:</strong> {releaseYear}</p>
                        <p><strong>Rating:</strong> {movie.vote_average?.toFixed(1)} / 10</p>
                        <p><strong>Genres:</strong> {genres}</p>
                        <p><strong>Runtime:</strong> {runtime}</p>
                    </div>

                    <div className={styles.ratingBadge}>
                        <Chip
                            label={`★ ${movie.vote_average?.toFixed(1)}`}
                            color={
                                movie.vote_average >= 7
                                    ? 'success'
                                    : movie.vote_average >= 5
                                        ? 'warning'
                                        : 'error'
                            }
                            size="medium"
                        />
                    </div>

                    <div className={styles.overview}>
                        <h3>Overview</h3>
                        <p>{movie.overview || 'No overview available.'}</p>
                    </div>
                </div>
            </div>

            {/* Актеры */}
            {cast.length > 0 && (
                <section className={styles.section}>
                    <h2>Top Cast</h2>
                    <div className={styles.castList}>
                        {cast.map(actor => (
                            <div key={actor.id} className={styles.actorCard}>
                                <img
                                    src={
                                        actor.profile_path
                                            ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                                            : PLACEHOLDER
                                    }
                                    alt={actor.name}
                                    className={styles.actorPhoto}
                                />
                                <p className={styles.actorName}>{actor.name}</p>
                                <p className={styles.actorCharacter}>{actor.character}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Похожие фильмы */}
            {similar.length > 0 && (
                <section className={styles.section}>
                    <h2>Similar Movies</h2>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                        {similar.map(movie => (
                            <div
                                key={movie.id}
                                onClick={() => navigate(`/movie/${movie.id}`)}
                                style={{
                                    width: 200,
                                    cursor: 'pointer',
                                    borderRadius: 8,
                                    overflow: 'hidden',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                                }}
                            >
                                <img
                                    src={
                                        movie.poster_path
                                            ? `${IMAGE_BASE}${movie.poster_path}`
                                            : PLACEHOLDER
                                    }
                                    alt={movie.title}
                                    style={{ width: '100%', height: 300, objectFit: 'cover' }}
                                />
                                <div style={{ padding: 8 }}>
                                    <h4 style={{ margin: 0, fontSize: 14 }}>{movie.title}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default MovieDetailsPage;