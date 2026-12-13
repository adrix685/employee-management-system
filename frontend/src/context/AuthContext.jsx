import { createContext, useContext, useState } from "react";
import API from "../services/api";

// Create authentication context
const AuthContext = createContext();

// Context Provider
export const AuthProvider = ({ children }) => {
  // Store admin information
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem("admin");
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });

  // Check whether admin is logged in
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem("token");
  });

  // Admin login function
  const login = async (credentials) => {
    const response = await API.post("/admin/login", credentials);

    const { token, admin } = response.data;

    // Save token and admin information
    localStorage.setItem("token", token);
    localStorage.setItem("admin", JSON.stringify(admin));

    setAdmin(admin);
    setIsAuthenticated(true);

    return response.data;
  };

  // Admin logout function
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    setAdmin(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access authentication
export const useAuth = () => {
  return useContext(AuthContext);
};

/*

Understand the important parts
Code	Purpose
createContext()	Creates shared authentication storage
useState()	Stores admin and login status
login()	Sends admin credentials to backend
localStorage.setItem()	Saves token and admin details
logout()	Removes saved login information
AuthProvider	Makes authentication available to components
useAuth()	Lets components access authentication

Important: This code assumes your login API returns { token, admin }. If your backend uses a different response structure, we'll adjust it.
*/