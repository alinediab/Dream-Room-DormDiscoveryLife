import React, { createContext, useContext, useEffect, useState } from "react";
import { loginUser, logoutUser, getMe } from "../services/authService";
import Cookies from "js-cookie";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const token = Cookies.get("jwt");
        if (token) {
          const userData = await getMe();
          setUser(userData);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      const userData = await loginUser(email, password);
      setUser(userData);
      return userData;
    } catch (err) {
      setError(err.response?.data || "Login failed");
      throw err;
    }
  };

  const logout = async () => {
    try {
      await logoutUser();
      setUser(null);
      Cookies.remove("jwt");
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const isAdmin = user?.isAdmin || false;

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    setUser,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
