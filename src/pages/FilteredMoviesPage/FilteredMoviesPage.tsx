import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDiscoverMoviesQuery } from '../../store/api/tmdbApi';
import FilterSidebar from '../../components/FilterSidebar/FilterSidebar';
import MovieList from '../../components/MovieList/MovieList';
import Pagination from '../../components/Pagination/Pagination';
import SkeletonCard from '../../components/SkeletonCard/SkeletonCard';
import LinearProgressBar from '../../components/LinearProgressBar/LinearProgressBar';
import styles from './FilteredMoviesPage.module.css';

const FilteredMoviesPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const pageFromUrl = parseInt(searchParams.get('page') || '1', 10);
    const sortBy = searchParams.get('sort_by') || 'popularity.desc';
    const voteGte = parseFloat(searchParams.get('vote_average.gte') || '0');
    const voteLte = parseFloat(searchParams.get('vote_average.lte') || '10');
    const withGenres = searchParams.get('with_genres') || '';

    const [page, setPage] = useState(pageFromUrl);

    const { data, isLoading, error } = useDiscoverMoviesQuery({
        page,
        sort_by: sortBy,
        'vote_average.gte': voteGte,
        'vote_average.lte': voteLte,
        with_genres: withGenres,
    });

    const handleFilterChange = (newFilters: {
        sort_by: string;
        'vote_average.gte': number;
        'vote_average.lte': number;
        with_genres: string;
    }) => {
        setSearchParams({
            page: '1',
            sort_by: newFilters.sort_by,
            'vote_average.gte': newFilters['vote_average.gte'].toString(),
            'vote_average.lte': newFilters['vote_average.lte'].toString(),
            with_genres: newFilters.with_genres,
        });
        setPage(1);
    };

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        searchParams.set('page', newPage.toString());
        setSearchParams(searchParams);
    };

    return (
        <div className={styles.container}>
            <LinearProgressBar loading={isLoading} />
            <FilterSidebar
                filters={{ sort_by: sortBy, 'vote_average.gte': voteGte, 'vote_average.lte': voteLte, with_genres: withGenres }}
                onFiltersChange={handleFilterChange}
            />
            <div className={styles.results}>
                <h2>Filtered Movies</h2>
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
                            onPageChange={handlePageChange}
                        />
                    </>
                )}
            </div>
        </div>
    );
};

export default FilteredMoviesPage;