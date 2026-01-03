import { useState, useCallback } from 'react';
import { handleApiError } from '../utils/api';

/**
 * Custom hook for API calls with loading and error states
 * @returns {object} API call utilities
 */
export function useApi() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * Execute an API call with automatic loading/error handling
     * @param {Function} apiCall - Async function that makes the API call
     * @param {Object} options - Options for the API call
     * @returns {Promise} API call result
     */
    const execute = useCallback(async (apiCall, options = {}) => {
        const { onSuccess, onError, showError = true } = options;

        setLoading(true);
        setError(null);

        try {
            const result = await apiCall();

            if (onSuccess) {
                onSuccess(result);
            }

            return result;
        } catch (err) {
            const errorMessage = handleApiError(err);

            if (showError) {
                setError(errorMessage);
            }

            if (onError) {
                onError(err, errorMessage);
            }

            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Clear error state
     */
    const clearError = useCallback(() => {
        setError(null);
    }, []);

    /**
     * Reset all states
     */
    const reset = useCallback(() => {
        setLoading(false);
        setError(null);
    }, []);

    return {
        loading,
        error,
        execute,
        clearError,
        reset,
    };
}
