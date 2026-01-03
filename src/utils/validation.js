/**
 * Validation utility functions
 */

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {boolean} Validation result
 */
export const validateEmail = (email) => {
    if (!email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate phone number (Indian format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} Validation result
 */
export const validatePhone = (phone) => {
    if (!phone) return false;
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    // Check if it's 10 digits (Indian mobile) or 12 digits (with country code)
    return cleaned.length === 10 || (cleaned.length === 12 && cleaned.startsWith('91'));
};

/**
 * Validate OTP (6 digits)
 * @param {string} otp - OTP to validate
 * @returns {boolean} Validation result
 */
export const validateOTP = (otp) => {
    if (!otp) return false;
    const otpRegex = /^\d{6}$/;
    return otpRegex.test(otp);
};

/**
 * Validate required field
 * @param {*} value - Value to validate
 * @returns {boolean} Validation result
 */
export const validateRequired = (value) => {
    if (typeof value === 'string') {
        return value.trim().length > 0;
    }
    return value !== null && value !== undefined;
};

/**
 * Validate minimum length
 * @param {string} value - Value to validate
 * @param {number} minLength - Minimum length
 * @returns {boolean} Validation result
 */
export const validateMinLength = (value, minLength) => {
    if (!value) return false;
    return value.length >= minLength;
};

/**
 * Validate maximum length
 * @param {string} value - Value to validate
 * @param {number} maxLength - Maximum length
 * @returns {boolean} Validation result
 */
export const validateMaxLength = (value, maxLength) => {
    if (!value) return true; // Empty is valid for max length
    return value.length <= maxLength;
};
