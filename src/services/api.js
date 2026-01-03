import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API

// Auth API calls
export const authAPI = {
  googleLogin: async (idToken) => {
    const response = await api.post('/auth/google', { idToken });
    return response.data;
  },

  captureMobile: async (userId, mobileNumber) => {
    const response = await api.post('/auth/capture-mobile', { userId, mobileNumber });
    return response.data;
  },

  verifyMobileOTP: async (userId, otp) => {
    const response = await api.post('/auth/verify-mobile-otp', { userId, otp });
    return response.data;
  },

  resendOTP: async (userId) => {
    const response = await api.post('/auth/resend-otp', { userId });
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/users/me');
    return response.data;
  },
};

// Subscription API calls
export const subscriptionAPI = {
  getPlans: async () => {
    const response = await api.get('/subscriptions/plans');
    return response.data;
  },

  createSubscription: async (planId) => {
    const response = await api.post('/subscriptions/subscribe', { planId });
    return response.data;
  },

  getSubscriptionStatus: async () => {
    const response = await api.get('/subscriptions/status');
    return response.data;
  },

  createOrder: async (subscriptionId) => {
    const response = await api.post('/payments/create-order', { subscriptionId });
    return response.data;
  },

  verifyPayment: async (orderId, paymentId, signature) => {
    const response = await api.post('/payments/verify', {
      orderId,
      paymentId,
      signature,
    });
    return response.data;
  },
};

export default api;
