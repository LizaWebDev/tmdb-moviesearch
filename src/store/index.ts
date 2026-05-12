import { configureStore } from '@reduxjs/toolkit';
import { tmdbApi } from './api/tmdbApi';
import favoritesReducer from './slices/favoritesSlice';
import themeReducer from './slices/themeSlice';
import { rtkQueryErrorLogger } from './api/errorMiddleware';  // ← ДОБАВЬ ЭТОТ ИМПОРТ

export const store = configureStore({
    reducer: {
        favorites: favoritesReducer,
        theme: themeReducer,
        [tmdbApi.reducerPath]: tmdbApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
            .concat(tmdbApi.middleware)
            .concat(rtkQueryErrorLogger),  // ← ДОБАВЬ ЭТУ СТРОКУ
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;