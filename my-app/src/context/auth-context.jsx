import { createContext, useContext, useEffect, useState } from "react";

import {
  getStorageItem,
  removeStorageItem,
  setStorageItem,
} from "../utils/asyncStorage.utils";

import BaseInstance from "../api/base-instance";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      const storedToken = await getStorageItem("token");

      if (storedToken) {
        setToken(storedToken);
        setIsAuthenticated(true);
      }

      setLoading(false);
    };

    loadToken();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await BaseInstance.post("/auth/login", {
        email,
        password,
      });

      const receivedToken = response.data.token;

      if (!receivedToken) {
        return false;
      }

      await setStorageItem("token", receivedToken);

      setToken(receivedToken);
      setIsAuthenticated(true);

      return true;
    } catch (error) {
      console.log("Login error:", error.response?.data || error.message);
      return false;
    }
  };

  const logout = async () => {
    await removeStorageItem("token");

    setToken(null);
    setIsAuthenticated(false);
  };

  if (loading) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
}
