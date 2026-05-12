import React from 'react';
import { useSelector } from 'react-redux';
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { RootState } from '../store';

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const mode = useSelector((state: RootState) => state.theme.mode);

    const theme = createTheme({
        palette: {
            mode,
        },
    });

    React.useEffect(() => {
        document.documentElement.style.setProperty(
            '--bg',
            mode === 'dark' ? '#121212' : '#f5f5f5'
        );
        document.documentElement.style.setProperty(
            '--text',
            mode === 'dark' ? '#ffffff' : '#212121'
        );
    }, [mode]);

    return (
        <MuiThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </MuiThemeProvider>
    );
};

export default ThemeProvider;