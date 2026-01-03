import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    try {
      const storedUser = localStorage.getItem('user');
      const token = localStorage.getItem('token');

      if (storedUser && token && storedUser !== 'undefined') {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      // Clear invalid data
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
    setLoading(false);
  }, []);

  const login = async (idToken) => {
    try {
      const response = await authAPI.googleLogin(idToken);
      // Backend returns: { success: true, message: '...', data: { token, user } }
      const { token, user: userData } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      return userData;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // No logout endpoint in new API structure
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const captureMobile = async (mobileNumber) => {
    try {
      if (!user?.id) {
        throw new Error('User not logged in');
      }
      const response = await authAPI.captureMobile(user.id, mobileNumber);
      return response;
    } catch (error) {
      console.error('Mobile capture failed:', error);
      throw error;
    }
  };

  const verifyOTP = async (otp) => {
    try {
      if (!user?.id) {
        throw new Error('User not logged in');
      }
      const response = await authAPI.verifyMobileOTP(user.id, otp);

      // Update user with verified mobile status
      const updatedUser = { ...user, isMobileVerified: true };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);

      return response;
    } catch (error) {
      console.error('OTP verification failed:', error);
      throw error;
    }
  };

  const resendOTP = async () => {
    try {
      if (!user?.id) {
        throw new Error('User not logged in');
      }
      const response = await authAPI.resendOTP(user.id);
      return response;
    } catch (error) {
      console.error('Resend OTP failed:', error);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    login,
    logout,
    captureMobile,
    verifyOTP,
    resendOTP,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
