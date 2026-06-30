/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from "react";
import * as authService from "../services/authService";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [role, setRole] = useState(() => localStorage.getItem("role"));
  const [email, setEmail] = useState(() => localStorage.getItem("email"));
  const [loading] = useState(false);

  const restoreSession = () => {
    try {
      const savedToken = localStorage.getItem("token");
      const savedRole = localStorage.getItem("role");
      const savedEmail = localStorage.getItem("email");

      if (savedToken && savedRole && savedEmail) {
        setToken(savedToken);
        setRole(savedRole);
        setEmail(savedEmail);
      }
    } catch (error) {
      console.error("Failed to restore session from localStorage", error);
    }
  };

  useEffect(() => {
    // Session is synchronized on initialization.
  }, []);



  /**
   * Save authentication state to Context and LocalStorage.
   * @param {{ token: string, role: string, email: string }} sessionData
   */
  const login = (sessionData) => {
    if (!sessionData || !sessionData.token) return;

    localStorage.setItem("token", sessionData.token);
    localStorage.setItem("role", sessionData.role);
    localStorage.setItem("email", sessionData.email);

    setToken(sessionData.token);
    setRole(sessionData.role);
    setEmail(sessionData.email);
  };

  /**
   * Clear Context state and trigger localStorage cleanup.
   */
  const logout = () => {
    authService.logout();
    setToken(null);
    setRole(null);
    setEmail(null);
  };

  /**
   * Checks if user is authenticated.
   * @returns {boolean}
   */
  const isAuthenticated = () => {
    return !!token;
  };

  /**
   * Retrieve active session token.
   * @returns {string|null}
   */
  const getToken = () => {
    return token;
  };

  /**
   * Retrieve active user role.
   * @returns {string|null}
   */
  const getUserRole = () => {
    return role;
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        email,
        loading,
        login,
        logout,
        restoreSession,
        isAuthenticated,
        getToken,
        getUserRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
