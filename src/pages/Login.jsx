import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSuccess = async (credentialResponse) => {
    setLoading(true);
    setError('');

    try {
      const user = await login(credentialResponse.credential);

      if (user.isMobileVerified) {
        navigate('/fundamentalboard');
      } else {
        navigate('/verify-mobile');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError('Google login failed. Please try again.');
  };

  return (
    <>
      <div className="neural-bg"></div>
      <div className="grid-overlay"></div>

      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="viper-card rounded-3xl p-10 text-center">
            {/* Logo/Header */}
            <div className="mb-8">
              <div className="w-20 h-20 bg-viper-emerald rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-viper-emerald/30">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-black"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <h1 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">
                Viper <span className="text-viper-emerald">Login</span>
              </h1>
              <p className="text-slate-400 text-sm">Secure authentication portal</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-viper-rose/10 border border-viper-rose/30 rounded-xl p-4">
                <p className="text-viper-rose text-sm font-semibold">{error}</p>
              </div>
            )}

            {/* Google Login Button */}
            <div className="mb-6">
              {loading ? (
                <div className="bg-[#0a0a0a] border border-[#171717] rounded-xl py-4 px-6">
                  <div className="text-viper-emerald font-bold animate-pulse">
                    Authenticating...
                  </div>
                </div>
              ) : (
                <div className="flex justify-center">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    theme="filled_black"
                    size="large"
                    text="signin_with"
                    shape="rectangular"
                  />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="text-slate-500 text-xs">
              <p>By signing in, you agree to our Terms of Service</p>
            </div>
          </div>

          {/* Status Indicator */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 text-slate-600 text-xs">
              <div className="w-1.5 h-1.5 bg-viper-emerald rounded-full animate-pulse"></div>
              <span className="uppercase tracking-wider font-bold">Secure Connection</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
