import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

/**
 * Custom hook to safely consume AuthContext.
 * @returns {{
 *  token: string|null,
 *  role: string|null,
 *  email: string|null,
 *  loading: boolean,
 *  login: (data: any) => void,
 *  logout: () => void,
 *  restoreSession: () => void,
 *  isAuthenticated: () => boolean,
 *  getToken: () => string|null,
 *  getUserRole: () => string|null
 * }}
 */
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default useAuth;
