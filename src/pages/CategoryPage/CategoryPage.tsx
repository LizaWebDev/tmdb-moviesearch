import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    useGetPopularMoviesQuery,
    useGetTopRatedMoviesQuery,
    useGetUpcomingMoviesQuery,
    useGetNowPlayingMoviesQuery,
} from '../../store/api/tmdbApi';
import MovieList from '../../components/MovieList/MovieList';
import CategoryButtons from '../../components/CategoryButtons/CategoryButtons';
import Pagination from '../../components/Pagination/Pagination';
import SkeletonCard from '../../components/SkeletonCard/SkeletonCard';
import LinearProgressBar from '../../components/LinearProgressBar/LinearProgressBar';

const CategoryPage: React.FC = () => {
    const { category = 'popular' } = useParams<{ category?: string }>();
    const [page, setPage] = useState(1);

    const queryHook =
        category === 'popular'
            ? useGetPopularMoviesQuery
            : category === 'top_rated'
                ? useGetTopRatedMoviesQuery
                : category === 'upcoming'
                    ? useGetUpcomingMoviesQuery
                    : useGetNowPlayingMoviesQuery;

    const { data, isLoading, error } = queryHook(page);

    const title = category.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    return (
        <div style={{ padding: 16 }}>
            <LinearProgressBar loading={isLoading} />
            <CategoryButtons />
            <h2>{title} Movies</h2>
            {isLoading ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                    {Array.from({ length: 12 }).map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            ) : error ? (
                <p>Error loading movies.</p>
            ) : (
                <>
                    <MovieList movies={data?.results ?? []} />
                    <Pagination
                        currentPage={page}
                        totalPages={data?.total_pages ?? 1}
                        onPageChange={setPage}
                    />
                </>
            )}
        </div>
    );
};

export default CategoryPage;