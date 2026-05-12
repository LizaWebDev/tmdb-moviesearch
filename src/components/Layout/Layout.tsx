import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

const Layout: React.FC = () => {
    return (
        <>
            <Header />
            <main style={{ minHeight: '80vh', padding: '16px' }}>
                <Outlet />
            </main>
            <Footer />
        </>
    );
};

export default Layout;