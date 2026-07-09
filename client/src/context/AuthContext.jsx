import { createContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import * as authService from '../services/authService';
import { getStoredUser } from '../utils/helpers';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, rehydrate session from localStorage
  useEffect(() => {
    const storedUser = getStoredUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const persistUser = (userData) => {
    localStorage.setItem('rf_user', JSON.stringify(userData));
    setUser(userData);
  };

  const register = useCallback(async (payload) => {
    const data = await authService.registerUser(payload);
    persistUser(data);
    toast.success(`Welcome to RecipeFinder, ${data.name}!`);
    return data;
  }, []);

  const login = useCallback(async (payload) => {
    const data = await authService.loginUser(payload);
    persistUser(data);
    toast.success(`Welcome back, ${data.name}!`);
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('rf_user');
    setUser(null);
    toast.info('You have been logged out');
  }, []);

  // Merges partial updates (e.g., after profile edit) into stored session
  const updateUserInSession = useCallback((partialUser) => {
    setUser((prev) => {
      const merged = { ...prev, ...partialUser };
      localStorage.setItem('rf_user', JSON.stringify(merged));
      return merged;
    });
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
    updateUserInSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
