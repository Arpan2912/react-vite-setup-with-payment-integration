import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <>
      <div className="neural-bg"></div>
      <div className="grid-overlay"></div>

      <div className="min-h-screen p-8" style={{ backgroundColor: 'var(--color-background)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-black"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
                    Profile
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-textMuted)' }}>
                    Your account details
                  </p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span style={{ color: 'var(--color-textMuted)' }}>Name:</span>
                  <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                    {user?.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--color-textMuted)' }}>Email:</span>
                  <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                    {user?.email}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--color-textMuted)' }}>Mobile:</span>
                  <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                    {user?.mobileNumber || 'Not set'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ color: 'var(--color-textMuted)' }}>Status:</span>
                  <span
                    className="text-xs font-bold px-2 py-1 rounded"
                    style={{
                      backgroundColor: user?.isMobileVerified
                        ? 'rgba(16, 185, 129, 0.2)'
                        : 'rgba(251, 191, 36, 0.2)',
                      color: user?.isMobileVerified
                        ? 'var(--color-success)'
                        : 'var(--color-warning)',
                    }}
                  >
                    {user?.isMobileVerified ? 'Verified' : 'Pending'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/plans')}
                  className="w-full text-left p-4 rounded-xl transition-all hover:scale-105"
                  style={{
                    backgroundColor: 'var(--color-background)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-black"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M3 9h18M9 21V9" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-bold" style={{ color: 'var(--color-text)' }}>
                        View Plans
                      </div>
                      <div className="text-xs" style={{ color: 'var(--color-textMuted)' }}>
                        Upgrade your subscription
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => navigate('/fundamentalboard')}
                  className="w-full text-left p-4 rounded-xl transition-all hover:scale-105"
                  style={{
                    backgroundColor: 'var(--color-background)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: 'var(--color-success)' }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-black"
                      >
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-bold" style={{ color: 'var(--color-text)' }}>
                        Fundamental Board
                      </div>
                      <div className="text-xs" style={{ color: 'var(--color-textMuted)' }}>
                        Analyze stock data
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Welcome Card */}
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                Welcome,{' '}
                <span style={{ color: 'var(--color-primary)' }}>{user?.name?.split(' ')[0]}</span>!
              </h3>
              <p className="text-sm mb-4" style={{ color: 'var(--color-textMuted)' }}>
                You're all set to start using Viper. Explore our features and make the most of your
                subscription.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ color: 'var(--color-success)' }}
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-sm" style={{ color: 'var(--color-text)' }}>
                    Account verified
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ color: 'var(--color-success)' }}
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-sm" style={{ color: 'var(--color-text)' }}>
                    Full access granted
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
