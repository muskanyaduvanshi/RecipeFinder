import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach JWT token from localStorage to every request, if present
api.interceptors.request.use(
  (config) => {
    const storedUser = localStorage.getItem('rf_user');
    if (storedUser) {
      const { token } = JSON.parse(storedUser);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Global response handler - normalizes error messages and handles 401s
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'Something went wrong';

    if (error.response?.status === 401) {
      // Token invalid/expired - clear stored session
      localStorage.removeItem('rf_user');
    }

    return Promise.reject(new Error(message));
  }
);

export default api;
