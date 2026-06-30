/**
 * Checks if a given value is empty or null.
 * @param {any} value 
 * @returns {boolean}
 */
export const isRequired = (value) => {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  return true;
};

/**
 * Validates whether an email format is valid.
 * @param {string} email 
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates whether a password meets the minimum length requirement.
 * @param {string} password 
 * @returns {boolean}
 */
export const isValidPassword = (password) => {
  if (!password) return false;
  return password.length >= 6;
};
