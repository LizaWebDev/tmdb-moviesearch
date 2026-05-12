import { z } from 'zod';

export const movieSchema = z.object({
    id: z.number(),
    title: z.string(),
    poster_path: z.string().nullable(),
    backdrop_path: z.string().nullable(),
    overview: z.string(),
    release_date: z.string(),
    vote_average: z.number(),
    genre_ids: z.array(z.number()),
});

export const movieDetailSchema = movieSchema.extend({
    genres: z.array(z.object({ id: z.number(), name: z.string() })),
    runtime: z.number().nullable(),
    tagline: z.string().nullable(),
});

export const movieListResponseSchema = z.object({
    page: z.number(),
    results: z.array(movieSchema),
    total_pages: z.number(),
    total_results: z.number(),
});

export const actorSchema = z.object({
    id: z.number(),
    name: z.string(),
    character: z.string(),
    profile_path: z.string().nullable(),
});

export const creditsSchema = z.object({
    cast: z.array(actorSchema),
});

export const genreSchema = z.object({
    id: z.number(),
    name: z.string(),
});

export const genresResponseSchema = z.object({
    genres: z.array(genreSchema),
});

export type Movie = z.infer<typeof movieSchema>;
export type MovieDetail = z.infer<typeof movieDetailSchema>;
export type MovieListResponse = z.infer<typeof movieListResponseSchema>;
export type Actor = z.infer<typeof actorSchema>;
export type Genre = z.infer<typeof genreSchema>;

export const validateResponse = <T>(schema: z.ZodSchema<T>, data: unknown): T => {
    return schema.parse(data);
};