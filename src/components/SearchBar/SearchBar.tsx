import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    TextField,
    Button,
    Paper,
    IconButton,
    Divider,
    useTheme,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import styles from './SearchBar.module.css';

const SearchBar: React.FC = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    const handleSearch = () => {
        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query.trim())}`);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleClear = () => {
        setQuery('');
    };

    return (
        <div className={styles.searchContainer}>
            <div className={styles.searchWrapper}>
                <Paper
                    elevation={0}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        maxWidth: 600,
                        width: '100%',
                        margin: '0 auto',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        backgroundColor: isDark ? '#2d2d3f' : '#f5f5f7',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            backgroundColor: isDark ? '#363650' : '#eeeeef',
                        },
                        '&:focus-within': {
                            backgroundColor: isDark ? '#3d3d55' : '#ffffff',
                            boxShadow: isDark
                                ? '0 4px 20px rgba(0, 0, 0, 0.4)'
                                : '0 4px 20px rgba(0, 0, 0, 0.1)',
                        },
                    }}
                >
                    {/* Иконка поиска */}
                    <SearchIcon
                        sx={{
                            ml: 2,
                            color: isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.5)',
                            fontSize: 24,
                            flexShrink: 0,
                        }}
                    />

                    {/* Поле ввода */}
                    <TextField
                        variant="standard"
                        placeholder="Search movies..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        fullWidth
                        slotProps={{
                            input: {
                                disableUnderline: true,
                            },
                        }}
                        sx={{
                            mx: 2,
                            '& .MuiInputBase-root': {
                                fontSize: '1.1rem',
                                color: isDark ? '#ffffff' : '#333333',
                            },
                            '& .MuiInputBase-input': {
                                py: 2,
                                '&::placeholder': {
                                    color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.4)',
                                    opacity: 1,
                                },
                            },
                        }}
                    />

                    {/* Кнопка очистки (показывается только когда есть текст) */}
                    {query && (
                        <IconButton
                            onClick={handleClear}
                            size="small"
                            sx={{
                                mr: 0.5,
                                color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.4)',
                                '&:hover': {
                                    color: isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.8)',
                                    backgroundColor: isDark
                                        ? 'rgba(255, 255, 255, 0.1)'
                                        : 'rgba(0, 0, 0, 0.05)',
                                },
                            }}
                        >
                            <ClearIcon fontSize="small" />
                        </IconButton>
                    )}

                    {/* Разделитель */}
                    <Divider
                        orientation="vertical"
                        flexItem
                        sx={{
                            borderColor: isDark
                                ? 'rgba(255, 255, 255, 0.1)'
                                : 'rgba(0, 0, 0, 0.1)',
                        }}
                    />

                    {/* Кнопка Search */}
                    <Button
                        onClick={handleSearch}
                        disabled={!query.trim()}
                        sx={{
                            px: 3,
                            py: 2,
                            textTransform: 'none',
                            fontWeight: 600,
                            fontSize: '1rem',
                            color: isDark ? '#ffffff' : '#1976d2',
                            '&:hover': {
                                backgroundColor: isDark
                                    ? 'rgba(255, 255, 255, 0.05)'
                                    : 'rgba(25, 118, 210, 0.05)',
                            },
                            '&:disabled': {
                                color: isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.26)',
                            },
                        }}
                    >
                        Search
                    </Button>
                </Paper>
            </div>
        </div>
    );
};

export default SearchBar;