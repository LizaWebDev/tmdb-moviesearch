import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <p>© 2025 Kinopoisk Demo · Data courtesy of TMDB.</p>
        </footer>
    );
};

export default Footer;