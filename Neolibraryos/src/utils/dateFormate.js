/**
 * Converts ISO database timestamps into clean, readable date formats.
 * @param {string|Date} isoString - The incoming database timestamp string.
 * @returns {string} Formatted presentation (e.g., "May 24, 2026")
 */
export const formatDateStandard = (isoString) => {
  if (!isoString) return 'N/A';
  const dateObj = new Date(isoString);
  
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Generates an estimated fulfillment date display framework.
 * @param {string|Date} orderDate - The initialization order date.
 * @param {number} transitDays - Estimated shipping duration.
 * @returns {string} Expected arrival format.
 */
export const calculateDeliveryEstimate = (orderDate, transitDays = 4) => {
  if (!orderDate) return '';
  const initialDate = new Date(orderDate);
  initialDate.setDate(initialDate.getDate() + transitDays);
  
  return initialDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};