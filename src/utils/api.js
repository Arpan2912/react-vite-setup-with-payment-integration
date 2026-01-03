/**
 * API utility functions
 */

/**
 * Handle API errors and extract error message
 * @param {Error} error - Error object from API call
 * @returns {string} User-friendly error message
 */
export const handleApiError = (error) => {
    // Network error
    if (!error.response) {
        return 'Network error. Please check your internet connection.';
    }

    // Server error with message
    if (error.response?.data?.message) {
        return error.response.data.message;
    }

    // HTTP status errors
    const status = error.response?.status;
    switch (status) {
        case 400:
            return 'Invalid request. Please check your input.';
        case 401:
            return 'Unauthorized. Please login again.';
        case 403:
            return 'Access forbidden. You don\'t have permission.';
        case 404:
            return 'Resource not found.';
        case 500:
            return 'Server error. Please try again later.';
        case 503:
            return 'Service unavailable. Please try again later.';
        default:
            return 'An error occurred. Please try again.';
    }
};

/**
 * Build query string from object
 * @param {Object} params - Query parameters
 * @returns {string} Query string
 */
export const buildQueryString = (params) => {
    if (!params || Object.keys(params).length === 0) {
        return '';
    }

    const queryString = Object.entries(params)
        .filter(([_, value]) => value !== null && value !== undefined && value !== '')
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
        .join('&');

    return queryString ? `?${queryString}` : '';
};

/**
 * Check if error is authentication error
 * @param {Error} error - Error object
 * @returns {boolean} Is auth error
 */
export const isAuthError = (error) => {
    return error.response?.status === 401;
};

/**
 * Check if error is network error
 * @param {Error} error - Error object
 * @returns {boolean} Is network error
 */
export const isNetworkError = (error) => {
    return !error.response && error.message === 'Network Error';
};

/**
 * Retry API call with exponential backoff
 * @param {Function} apiCall - API call function
 * @param {number} maxRetries - Maximum number of retries
 * @param {number} delay - Initial delay in ms
 * @returns {Promise} API call result
 */
export const retryApiCall = async (apiCall, maxRetries = 3, delay = 1000) => {
    let lastError;

    for (let i = 0; i < maxRetries; i++) {
        try {
            return await apiCall();
        } catch (error) {
            lastError = error;

            // Don't retry on auth errors or client errors
            if (isAuthError(error) || (error.response?.status >= 400 && error.response?.status < 500)) {
                throw error;
            }

            // Wait before retrying (exponential backoff)
            if (i < maxRetries - 1) {
                await new Promise((resolve) => setTimeout(resolve, delay * Math.pow(2, i)));
            }
        }
    }

    throw lastError;
};
