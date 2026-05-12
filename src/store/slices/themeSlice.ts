import { createSlice } from '@reduxjs/toolkit';

interface ThemeState {
    mode: 'light' | 'dark';
}

const savedTheme = localStorage.getItem('theme') as ThemeState['mode'] | null;

const initialState: ThemeState = {
    mode: savedTheme || 'light',
};

export const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light';
            localStorage.setItem('theme', state.mode);
        },
    },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;