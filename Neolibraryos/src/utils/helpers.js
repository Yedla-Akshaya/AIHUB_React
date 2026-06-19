/**
 * Safe object deep cloning utility helper to decouple states.
 * @param {any} targets - Raw data source structure.
 * @returns {any} Separated deep cloned duplicate.
 */
export const deepClone = (targets) => {
  if (targets === null || typeof targets !== 'object') return targets;
  try {
    return JSON.parse(JSON.stringify(targets));
  } catch (error) {
    console.error('Deep clone tracking execution encountered exception:', error);
    return targets;
  }
};

/**
 * Translates wild error outputs into clean, user-friendly presentation strings.
 * @param {any} errorInstance - The caught error object or raw text.
 * @returns {string} Human-readable feedback statement message.
 */
export const extractErrorMessage = (errorInstance) => {
  if (!errorInstance) return 'An unexpected background platform anomaly occurred.';
  if (typeof errorInstance === 'string') return errorInstance;
  if (errorInstance.message) return errorInstance.message;
  return 'Could not process database instructions parameters context seamlessly.';
};

/**
 * Delay execution pause thread timer (Promisified sleep helper).
 * @param {number} millisecondDuration - Wait parameters duration.
 * @returns {Promise<void>} Resolves when standard timer window lapses.
 */
export const delayExecution = (millisecondDuration = 1000) => {
  return new Promise((resolve) => setTimeout(resolve, millisecondDuration));
};

/**
 * Groups an array of objects by a specific object property key.
 * @param {Array} collectionArray - Target rows to group.
 * @param {string} structuralPropertyKey - Object parameter value used as sorting index.
 * @returns {Object} Grouped array matrix collections keys.
 */
export const groupCollectionByKey = (collectionArray = [], structuralPropertyKey) => {
  return collectionArray.reduce((groupedCache, itemObject) => {
    const classificationValue = itemObject[structuralPropertyKey];
    if (!groupedCache[classificationValue]) {
      groupedCache[classificationValue] = [];
    }
    groupedCache[classificationValue].push(itemObject);
    return groupedCache;
  }, {});
};

/**
 * Verifies if an object configuration is completely empty.
 * @param {Object} targetObject - The object to evaluate.
 * @returns {boolean} True if empty, false otherwise.
 */
export const isEmptyObject = (targetObject) => {
  if (!targetObject) return true;
  return Object.keys(targetObject).length === 0 && targetObject.constructor === Object;
};