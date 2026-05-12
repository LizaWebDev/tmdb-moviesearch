import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
    validateResponse,
    movieListResponseSchema,
    movieDetailSchema,
    creditsSchema,
    genresResponseSchema,
    MovieListResponse,
    MovieDetail,
    Actor,
    Genre,
} from '../../api/zodSchemas';

const BASE_URL = 'https://api.themoviedb.org/3';

export const tmdbApi = createApi({
    reducerPath: 'tmdbApi',
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
        prepareHeaders: (headers) => {
            headers.set(
                'Authorization',
                `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMDAwM2RlYzA5ZTQ3NWU5OGEyMzY5MTg3NDI3ZmJiNSIsIm5iZiI6MTc3ODU2NTAyOC44MzksInN1YiI6IjZhMDJiZmE0MGZiYTg3NDZkNTQyMTU3ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VamN-maHvw4XAeenvNbqaVSBj7HJKo1ptcYYqXPi1kc`
            );
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getPopularMovies: builder.query<MovieListResponse, number>({
            query: (page = 1) => `/movie/popular?language=en-US&page=${page}`,
            transformResponse: (response: unknown) =>
                validateResponse(movieListResponseSchema, response),
        }),
        getTopRatedMovies: builder.query<MovieListResponse, number>({
            query: (page = 1) => `/movie/top_rated?language=en-US&page=${page}`,
            transformResponse: (response: unknown) =>
                validateResponse(movieListResponseSchema, response),
        }),
        getUpcomingMovies: builder.query<MovieListResponse, number>({
            query: (page = 1) => `/movie/upcoming?language=en-US&page=${page}`,
            transformResponse: (response: unknown) =>
                validateResponse(movieListResponseSchema, response),
        }),
        getNowPlayingMovies: builder.query<MovieListResponse, number>({
            query: (page = 1) => `/movie/now_playing?language=en-US&page=${page}`,
            transformResponse: (response: unknown) =>
                validateResponse(movieListResponseSchema, response),
        }),
        searchMovies: builder.query<MovieListResponse, { query: string; page: number }>({
            query: ({ query, page = 1 }) =>
                `/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=${page}`,
            transformResponse: (response: unknown) =>
                validateResponse(movieListResponseSchema, response),
        }),
        discoverMovies: builder.query<
            MovieListResponse,
            {
                page: number;
                sort_by?: string;
                'vote_average.gte'?: number;
                'vote_average.lte'?: number;
                with_genres?: string;
            }
            >({
            query: (params) => {
                const searchParams: Record<string, string> = {
                    language: 'en-US',
                    page: String(params.page),
                };
                if (params.sort_by) searchParams.sort_by = params.sort_by;
                if (params['vote_average.gte'] !== undefined)
                    searchParams['vote_average.gte'] = String(params['vote_average.gte']);
                if (params['vote_average.lte'] !== undefined)
                    searchParams['vote_average.lte'] = String(params['vote_average.lte']);
                if (params.with_genres) searchParams.with_genres = params.with_genres;

                const urlParams = new URLSearchParams(searchParams);
                return `/discover/movie?${urlParams.toString()}`;
            },
            transformResponse: (response: unknown) =>
                validateResponse(movieListResponseSchema, response),
        }),
        getMovieDetails: builder.query<MovieDetail, number>({
            query: (id) => `/movie/${id}?language=en-US`,
            transformResponse: (response: unknown) =>
                validateResponse(movieDetailSchema, response),
        }),
        getMovieCredits: builder.query<{ cast: Actor[] }, number>({
            query: (id) => `/movie/${id}/credits?language=en-US`,
            transformResponse: (response: unknown) => {
                const data = validateResponse(creditsSchema, response);
                return { cast: data.cast.slice(0, 6) };
            },
        }),
        getSimilarMovies: builder.query<MovieListResponse, number>({
            query: (id) => `/movie/${id}/similar?language=en-US&page=1`,
            transformResponse: (response: unknown) =>
                validateResponse(movieListResponseSchema, response),
        }),
        getGenres: builder.query<Genre[], void>({
            query: () => '/genre/movie/list?language=en',
            transformResponse: (response: unknown) => {
                const data = validateResponse(genresResponseSchema, response);
                return data.genres;
            },
        }),
    }),
});

export const {
    useGetPopularMoviesQuery,
    useGetTopRatedMoviesQuery,
    useGetUpcomingMoviesQuery,
    useGetNowPlayingMoviesQuery,
    useSearchMoviesQuery,
    useDiscoverMoviesQuery,
    useGetMovieDetailsQuery,
    useGetMovieCreditsQuery,
    useGetSimilarMoviesQuery,
    useGetGenresQuery,
} = tmdbApi;