import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { toggleTheme } from '../../store/slices/themeSlice';
import { IconButton, Tooltip } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import styles from './Header.module.css';

const Header: React.FC = () => {
    const themeMode = useSelector((state: RootState) => state.theme.mode);
    const dispatch = useDispatch();

    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <Link to="/">
                    <img
                        src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537fb228cf3ded904ef09b136fe3fec72548ebc1fea3fbbd1ad9e36364db38b.svg"
                        alt="TMDB logo"
                        className={styles.logoImg}
                    />
                </Link>
            </div>
            <nav className={styles.nav}>
                <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ''}>
                    Main
                </NavLink>
                <NavLink to="/category" className={({ isActive }) => isActive ? styles.active : ''}>
                    Category Movies
                </NavLink>
                <NavLink to="/filter" className={({ isActive }) => isActive ? styles.active : ''}>
                    Filtered Movies
                </NavLink>
                <NavLink to="/search" className={({ isActive }) => isActive ? styles.active : ''}>
                    Search
                </NavLink>
                <NavLink to="/favorites" className={({ isActive }) => isActive ? styles.active : ''}>
                    Favorites
                </NavLink>
            </nav>
            <Tooltip title={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} mode`}>
                <IconButton onClick={() => dispatch(toggleTheme())} color="inherit">
                    {themeMode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                </IconButton>
            </Tooltip>
        </header>
    );
};

export default Header;