import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const VerifyMobile = () => {
  const [step, setStep] = useState('phone'); // 'phone' or 'otp'
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { captureMobile, verifyOTP, resendOTP } = useAuth();
  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await captureMobile(mobileNumber);
      setStep('otp');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await verifyOTP(otp);
      // Navigate to fundamentalboard after successful verification
      navigate('/fundamentalboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setError('');
    setLoading(true);

    try {
      await resendOTP();
      setError(''); // Clear any previous errors
      // Optionally show a success message
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="neural-bg"></div>
      <div className="grid-overlay"></div>

      <div
        className="min-h-screen flex items-center justify-center p-6"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <div className="max-w-md w-full">
          <div
            className="rounded-3xl p-10"
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
            }}
          >
            {/* Header */}
            <div className="text-center mb-8">
              <div
                className="w-16 h-16 rounded-xl mx-auto mb-4 flex items-center justify-center"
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
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                  <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
              </div>
              <h1
                className="text-2xl font-black mb-2 uppercase"
                style={{ color: 'var(--color-text)' }}
              >
                Verify <span style={{ color: 'var(--color-primary)' }}>Mobile</span>
              </h1>
              <p className="text-sm" style={{ color: 'var(--color-textMuted)' }}>
                {step === 'phone'
                  ? 'Enter your mobile number to receive OTP'
                  : 'Enter the OTP sent to your mobile'}
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div
                className="mb-6 rounded-xl p-4"
                style={{
                  backgroundColor: 'rgba(244, 63, 94, 0.1)',
                  border: '1px solid rgba(244, 63, 94, 0.3)',
                }}
              >
                <p className="text-sm font-semibold" style={{ color: 'var(--color-error)' }}>
                  {error}
                </p>
              </div>
            )}

            {/* Phone Number Form */}
            {step === 'phone' && (
              <form onSubmit={handleSendOTP} className="space-y-6">
                <div>
                  <label
                    className="block text-sm font-bold mb-2 uppercase tracking-wider"
                    style={{ color: 'var(--color-textMuted)' }}
                  >
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-xl px-4 py-3 outline-none transition-all"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--color-primary)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
                    required
                    disabled={loading}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl font-bold uppercase tracking-wider transition-all text-black"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    opacity: loading ? 0.5 : 1,
                  }}
                  onMouseEnter={(e) =>
                    !loading && (e.currentTarget.style.transform = 'scale(1.05)')
                  }
                  onMouseLeave={(e) => !loading && (e.currentTarget.style.transform = 'scale(1)')}
                >
                  {loading ? 'Sending OTP...' : 'Send OTP'}
                </button>
              </form>
            )}

            {/* OTP Verification Form */}
            {step === 'otp' && (
              <form onSubmit={handleVerifyOTP} className="space-y-6">
                <div>
                  <label
                    className="block text-sm font-bold mb-2 uppercase tracking-wider"
                    style={{ color: 'var(--color-textMuted)' }}
                  >
                    Enter OTP
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="XXXXXX"
                    maxLength="6"
                    className="w-full rounded-xl px-4 py-3 text-center text-2xl tracking-widest outline-none transition-all font-mono"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--color-primary)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
                    required
                    disabled={loading}
                  />
                  <p className="text-xs mt-2" style={{ color: 'var(--color-textDim)' }}>
                    OTP sent to {mobileNumber}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl font-bold uppercase tracking-wider transition-all text-black"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    opacity: loading ? 0.5 : 1,
                  }}
                  onMouseEnter={(e) =>
                    !loading && (e.currentTarget.style.transform = 'scale(1.05)')
                  }
                  onMouseLeave={(e) => !loading && (e.currentTarget.style.transform = 'scale(1)')}
                >
                  {loading ? 'Verifying...' : 'Verify OTP'}
                </button>

                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="w-full py-3 rounded-xl font-bold uppercase tracking-wider transition-all"
                  style={{
                    backgroundColor: 'var(--color-background)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-textMuted)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--color-primary)';
                    e.currentTarget.style.borderColor = 'var(--color-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--color-textMuted)';
                    e.currentTarget.style.borderColor = 'var(--color-border)';
                  }}
                >
                  Change Number
                </button>
              </form>
            )}
          </div>

          {/* Resend OTP */}
          {step === 'otp' && (
            <div className="mt-6 text-center">
              <button
                onClick={handleResendOTP}
                disabled={loading}
                className="text-sm font-bold hover:underline"
                style={{
                  color: 'var(--color-primary)',
                  opacity: loading ? 0.5 : 1,
                }}
              >
                Resend OTP
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default VerifyMobile;
