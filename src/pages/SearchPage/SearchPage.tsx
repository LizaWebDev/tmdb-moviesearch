import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSearchMoviesQuery } from '../../store/api/tmdbApi';
import MovieList from '../../components/MovieList/MovieList';
import Pagination from '../../components/Pagination/Pagination';
import SkeletonCard from '../../components/SkeletonCard/SkeletonCard';
import LinearProgressBar from '../../components/LinearProgressBar/LinearProgressBar';
import { TextField, IconButton, InputAdornment } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';

const SearchPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const initialQuery = searchParams.get('q') || '';
    const [inputValue, setInputValue] = useState(initialQuery);
    const [page, setPage] = useState(1);

    const { data, isLoading, error } = useSearchMoviesQuery(
        { query: initialQuery, page },
        { skip: !initialQuery }
    );

    useEffect(() => {
        if (initialQuery) {
            setPage(1);
        }
    }, [initialQuery]);

    const handleSearch = () => {
        if (inputValue.trim()) {
            setSearchParams({ q: inputValue.trim(), page: '1' });
        } else {
            setSearchParams({});
        }
    };

    const handleClear = () => {
        setInputValue('');
        setSearchParams({});
    };

    return (
        <div style={{ padding: 16 }}>
            <LinearProgressBar loading={isLoading} />
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <TextField
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Search for a movie..."
                    size="small"
                    fullWidth
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    slotProps={{
                        input: {
                            endAdornment: inputValue ? (
                                <InputAdornment position="end">
                                    <IconButton onClick={handleClear} edge="end">
                                        <ClearIcon />
                                    </IconButton>
                                </InputAdornment>
                            ) : null,
                        },
                    }}
                />
            </div>
            {!initialQuery ? (
                <p>Enter a movie title to start searching</p>
            ) : isLoading ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                    {Array.from({ length: 12 }).map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            ) : error ? (
                <p>Error occurred.</p>
            ) : data && data.results.length > 0 ? (
                <>
                    <MovieList movies={data.results} />
                    <Pagination
                        currentPage={page}
                        totalPages={data.total_pages}
                        onPageChange={setPage}
                    />
                </>
            ) : (
                <p>No matches found for "{initialQuery}"</p>
            )}
        </div>
    );
};

export default SearchPage;