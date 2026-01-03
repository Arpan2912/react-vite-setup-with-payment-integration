import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ThemeSelector from './ThemeSelector';

const Header = ({ showNav = true, showLogout = true, title, subtitle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className="px-8 py-6 backdrop-blur-sm sticky top-0 z-50"
      style={{
        borderBottom: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-surface)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Left Side - Logo, Title, and Navigation */}
        <div className="flex items-center gap-8">
          {/* Logo */}
          <div
            className="p-2 rounded-xl cursor-pointer hover:scale-110 transition-transform"
            style={{ backgroundColor: 'var(--color-primary)' }}
            onClick={() => navigate('/fundamentalboard')}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000"
              strokeWidth="3"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>

          {/* Title */}
          <div>
            <h1
              className="text-2xl font-black uppercase tracking-tight"
              style={{ color: 'var(--color-text)' }}
            >
              {title || (
                <>
                  Viper <span style={{ color: 'var(--color-primary)' }}>Dashboard</span>
                </>
              )}
            </h1>
            {subtitle && (
              <p className="text-sm mt-1" style={{ color: 'var(--color-textMuted)' }}>
                {subtitle}
              </p>
            )}
          </div>

          {/* Navigation Links */}
          {showNav && (
            <nav
              className="flex items-center gap-6 ml-8 pl-8"
              style={{ borderLeft: '1px solid var(--color-border)' }}
            >
              <button
                onClick={() => navigate('/profile')}
                className="text-sm font-bold uppercase tracking-wider transition-all"
                style={{
                  color: isActive('/profile') ? 'var(--color-primary)' : 'var(--color-textMuted)',
                  borderBottom: isActive('/profile') ? '2px solid var(--color-primary)' : 'none',
                  paddingBottom: isActive('/profile') ? '4px' : '0',
                }}
                onMouseEnter={(e) =>
                  !isActive('/profile') && (e.currentTarget.style.color = 'var(--color-primary)')
                }
                onMouseLeave={(e) =>
                  !isActive('/profile') && (e.currentTarget.style.color = 'var(--color-textMuted)')
                }
              >
                Profile
              </button>
              <button
                onClick={() => navigate('/plans')}
                className="text-sm font-bold uppercase tracking-wider transition-all"
                style={{
                  color: isActive('/plans') ? 'var(--color-primary)' : 'var(--color-textMuted)',
                  borderBottom: isActive('/plans') ? '2px solid var(--color-primary)' : 'none',
                  paddingBottom: isActive('/plans') ? '4px' : '0',
                }}
                onMouseEnter={(e) =>
                  !isActive('/plans') && (e.currentTarget.style.color = 'var(--color-primary)')
                }
                onMouseLeave={(e) =>
                  !isActive('/plans') && (e.currentTarget.style.color = 'var(--color-textMuted)')
                }
              >
                Plans
              </button>
              <button
                onClick={() => navigate('/fundamentalboard')}
                className="text-sm font-bold uppercase tracking-wider transition-all"
                style={{
                  color: isActive('/fundamentalboard')
                    ? 'var(--color-primary)'
                    : 'var(--color-textMuted)',
                  borderBottom: isActive('/fundamentalboard')
                    ? '2px solid var(--color-primary)'
                    : 'none',
                  paddingBottom: isActive('/fundamentalboard') ? '4px' : '0',
                }}
                onMouseEnter={(e) =>
                  !isActive('/fundamentalboard') &&
                  (e.currentTarget.style.color = 'var(--color-primary)')
                }
                onMouseLeave={(e) =>
                  !isActive('/fundamentalboard') &&
                  (e.currentTarget.style.color = 'var(--color-textMuted)')
                }
              >
                FundamentalBoard
              </button>
            </nav>
          )}
        </div>

        {/* Right Side - Theme, User, and Logout */}
        <div className="flex items-center gap-4">
          {/* Theme Selector */}
          <ThemeSelector />

          {/* User Info and Logout */}
          <div
            className="flex items-center gap-4 pl-6"
            style={{ borderLeft: '1px solid var(--color-border)' }}
          >
            <div className="text-right">
              <p className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                {user?.name || 'User'}
              </p>
              <p className="text-xs" style={{ color: 'var(--color-textDim)' }}>
                {user?.email}
              </p>
            </div>

            {showLogout && (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl font-bold text-sm uppercase tracking-wider transition-all"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-textMuted)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-error)';
                  e.currentTarget.style.borderColor = 'var(--color-error)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--color-textMuted)';
                  e.currentTarget.style.borderColor = 'var(--color-border)';
                }}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
