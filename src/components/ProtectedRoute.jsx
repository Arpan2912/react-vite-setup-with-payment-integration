import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';

const ProtectedRoute = ({
  children,
  requireMobileVerification = true,
  showHeader = true,
  headerProps = {},
}) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <div className="text-lg font-bold animate-pulse" style={{ color: 'var(--color-primary)' }}>
          Loading...
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireMobileVerification && !user.isMobileVerified) {
    return <Navigate to="/verify-mobile" replace />;
  }

  return (
    <>
      {showHeader && <Header {...headerProps} />}
      {children}
    </>
  );
};

export default ProtectedRoute;
