/**
 * Formats a raw number into a clean currency string.
 * @param {number} amount - The numeric price to format.
 * @returns {string} Formatted output (e.g., $1,249.99)
 */
export const formatCurrency = (amount) => {
  if (typeof amount !== 'number') return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Truncates long text strings to keep UI layouts clean and spacious.
 * @param {string} text - The raw string.
 * @param {number} limit - Maximum character count.
 * @returns {string} Truncated string with an ellipsis appended.
 */
export const truncateText = (text, limit = 60) => {
  if (!text) return '';
  if (text.length <= limit) return text;
  return `${text.slice(0, limit).trim()}...`;
};

/**
 * Capitalizes the first letter of a given word or phrase string.
 * @param {string} string - Raw lowercase string.
 * @returns {string} Capitalized output.
 */
export const capitalizeWord = (string) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
};