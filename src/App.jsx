import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import { queryClient } from './lib/queryClient';
import Login from './pages/Login';
import VerifyMobile from './pages/VerifyMobile';
import Profile from './pages/Profile';
import Plans from './pages/Plans';
import FundamentalBoard from './pages/FundamentalBoard';
import TailwindTest from './components/TailwindTest';
import './index.css';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
          <ThemeProvider>
            <AuthProvider>
              <Router>
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route
                    path="/verify-mobile"
                    element={
                      <ProtectedRoute requireMobileVerification={false}>
                        <VerifyMobile />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute
                        headerProps={{
                          title: (
                            <>
                              <span style={{ color: 'var(--color-text)' }}>Your</span>{' '}
                              <span style={{ color: 'var(--color-primary)' }}>Profile</span>
                            </>
                          ),
                          subtitle: 'Manage your account details',
                        }}
                      >
                        <Profile />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/plans"
                    element={
                      <ProtectedRoute
                        headerProps={{
                          title: (
                            <>
                              <span style={{ color: 'var(--color-text)' }}>Choose Your</span>{' '}
                              <span style={{ color: 'var(--color-primary)' }}>Plan</span>
                            </>
                          ),
                          subtitle: 'Select the perfect plan for your needs',
                        }}
                      >
                        <Plans />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/fundamentalboard"
                    element={
                      <ProtectedRoute showHeader={true}>
                        <FundamentalBoard />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/dashboard" element={<Navigate to="/fundamentalboard" replace />} />
                  <Route path="/test" element={<TailwindTest />} />
                  <Route path="/" element={<Navigate to="/fundamentalboard" replace />} />
                </Routes>
              </Router>
            </AuthProvider>
          </ThemeProvider>
        </GoogleOAuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
