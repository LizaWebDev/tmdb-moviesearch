import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavoriteMovie {
    id: number;
    title: string;
    posterUrl: string | null;
    voteAverage: number;
}

interface FavoritesState {
    movies: FavoriteMovie[];
}

const loadFavorites = (): FavoriteMovie[] => {
    const data = localStorage.getItem('favorites');
    return data ? JSON.parse(data) : [];
};

const initialState: FavoritesState = {
    movies: loadFavorites(),
};

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<FavoriteMovie>) => {
            const index = state.movies.findIndex((m) => m.id === action.payload.id);
            if (index >= 0) {
                state.movies.splice(index, 1);
            } else {
                state.movies.push(action.payload);
            }
            localStorage.setItem('favorites', JSON.stringify(state.movies));
        },
    },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;