// API endpoint constants
export const API_ENDPOINTS = {
    AUTH: {
        GOOGLE_LOGIN: '/auth/google',
        VERIFY_MOBILE_OTP: '/auth/verify-mobile-otp',
        CAPTURE_MOBILE: '/auth/capture-mobile',
        RESEND_OTP: '/auth/resend-otp',
    },
    SUBSCRIPTIONS: {
        PLANS: '/subscriptions/plans',
        CURRENT: '/subscriptions/current',
        CREATE: '/subscriptions/create',
    },
    PAYMENTS: {
        CREATE_ORDER: '/payments/create-order',
        VERIFY: '/payments/verify',
    },
    USERS: {
        ME: '/users/me',
    },
};

// API configuration
export const API_CONFIG = {
    TIMEOUT: 30000, // 30 seconds
    RETRY_ATTEMPTS: 3,
};
