import React from 'react';
import Header from '../components/Header';

/**
 * Main layout with header
 * Used for authenticated pages
 */
export function MainLayout({ children, headerProps = {} }) {
    return (
        <>
            <Header {...headerProps} />
            <main>{children}</main>
        </>
    );
}

export default MainLayout;
