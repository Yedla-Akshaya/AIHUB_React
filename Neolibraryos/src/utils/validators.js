/**
 * Verifies email structural integrity criteria formats.
 * @param {string} email - Raw user string.
 * @returns {boolean} Validity confirmation statement.
 */
export const isValidEmail = (email) => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validates password strength parameters.
 * @param {string} password - Raw string.
 * @returns {boolean} Meets standard rules confirmation.
 */
export const isValidPassword = (password) => {
  if (!password) return false;
  return password.length >= 6;
};

/**
 * Validates checkout fields configuration.
 * @param {object} details - The shipping payload from the form state.
 * @returns {{isValid: boolean, errors: object}} Validation diagnostics object.
 */
export const validateCheckoutForm = (details) => {
  const errors = {};

  if (!details.name?.trim()) errors.name = 'Full identity designation is required.';
  if (!isValidEmail(details.email)) errors.email = 'A valid notification email is required.';
  if (!details.address?.trim()) errors.address = 'Destination shipping address is required.';
  if (!details.zip?.trim() || details.zip.trim().length < 5) {
    errors.zip = 'A valid delivery postal route code is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};