import api from "./api";

/**
 * Register a new user account.
 * @param {string} fullName
 * @param {string} email
 * @param {string} phone
 * @param {string} password
 * @returns {Promise<any>}
 */
export const register = async (fullName, email, phone, password) => {
  const response = await api.post("/auth/register", {
    fullName,
    email,
    phone,
    password,
  });
  return response.data;
};

/**
 * Log in a user and obtain a JWT session.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<any>}
 */
export const login = async (email, password) => {
  const response = await api.post("/auth/login", {
    email,
    password,
  });
  return response.data;
};

/**
 * Clear user credentials from localStorage.
 */
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("email");
};
