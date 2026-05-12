import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    useGetPopularMoviesQuery,
    useGetTopRatedMoviesQuery,
    useGetUpcomingMoviesQuery,
    useGetNowPlayingMoviesQuery,
} from '../../store/api/tmdbApi';
import MovieList from '../../components/MovieList/MovieList';
import SkeletonCard from '../../components/SkeletonCard/SkeletonCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import LinearProgressBar from '../../components/LinearProgressBar/LinearProgressBar';
import { Button } from '@mui/material';
import styles from './MainPage.module.css';

const MainPage: React.FC = () => {
    const navigate = useNavigate();
    const { data: popularData, isLoading: popularLoading } = useGetPopularMoviesQuery(1);
    const { data: topRatedData, isLoading: topRatedLoading } = useGetTopRatedMoviesQuery(1);
    const { data: upcomingData, isLoading: upcomingLoading } = useGetUpcomingMoviesQuery(1);
    const { data: nowPlayingData, isLoading: nowPlayingLoading } = useGetNowPlayingMoviesQuery(1);

    const isLoading = popularLoading || topRatedLoading || upcomingLoading || nowPlayingLoading;

    // Random backdrop for welcome
    const backdrops = popularData?.results.map((m: { backdrop_path: string | null }) => m.backdrop_path).filter(Boolean) ?? [];
    const randomBackdrop = backdrops.length
        ? `https://image.tmdb.org/t/p/original${backdrops[Math.floor(Math.random() * backdrops.length)]}`
        : null;

    if (isLoading) {
        return (
            <>
                <LinearProgressBar loading={isLoading} />
                <div style={{ padding: 16 }}>
                    <SearchBar />
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 16 }}>
                        {Array.from({ length: 6 }).map((_, i) => (
                            <SkeletonCard key={i} />
                        ))}
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <LinearProgressBar loading={isLoading} />
            <div
                className={styles.welcome}
                style={randomBackdrop ? { backgroundImage: `url(${randomBackdrop})` } : undefined}
            >
                <div className={styles.welcomeOverlay}>
                    <h1>Welcome.</h1>
                    <p>Millions of movies, TV shows and people to discover. Explore now.</p>
                    <SearchBar />
                </div>
            </div>

            <section className={styles.section}>
                <h2>Popular Movies</h2>
                <MovieList movies={popularData?.results.slice(0, 6) ?? []} />
                <Button variant="text" onClick={() => navigate('/category/popular')}>
                    View More
                </Button>
            </section>

            <section className={styles.section}>
                <h2>Top Rated</h2>
                <MovieList movies={topRatedData?.results.slice(0, 6) ?? []} />
                <Button variant="text" onClick={() => navigate('/category/top_rated')}>
                    View More
                </Button>
            </section>

            <section className={styles.section}>
                <h2>Upcoming</h2>
                <MovieList movies={upcomingData?.results.slice(0, 6) ?? []} />
                <Button variant="text" onClick={() => navigate('/category/upcoming')}>
                    View More
                </Button>
            </section>

            <section className={styles.section}>
                <h2>Now Playing</h2>
                <MovieList movies={nowPlayingData?.results.slice(0, 6) ?? []} />
                <Button variant="text" onClick={() => navigate('/category/now_playing')}>
                    View More
                </Button>
            </section>
        </>
    );
};

export default MainPage;