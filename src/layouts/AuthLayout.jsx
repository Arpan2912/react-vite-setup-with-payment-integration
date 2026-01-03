import React from 'react';

/**
 * Auth layout for login and verification pages
 * Includes background effects
 */
export function AuthLayout({ children }) {
    return (
        <>
            <div className="neural-bg"></div>
            <div className="grid-overlay"></div>
            <main>{children}</main>
        </>
    );
}

export default AuthLayout;
