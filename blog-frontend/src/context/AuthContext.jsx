import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Get token from localStorage when app starts
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Check if user is logged in
  const isAuthenticated = !!token;

  // Login
  const login = (jwtToken) => {
    localStorage.setItem("token", jwtToken);
    setToken(jwtToken);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  // Keep state in sync with localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};