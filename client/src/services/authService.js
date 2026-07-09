import api from './api';

// Registers a new user and returns { _id, name, email, avatar, token }
export const registerUser = async (payload) => {
  const { data } = await api.post('/auth/register', payload);
  return data;
};

// Logs in a user and returns { _id, name, email, avatar, token }
export const loginUser = async (payload) => {
  const { data } = await api.post('/auth/login', payload);
  return data;
};

// Logs out the current user (server-side no-op, clears client state)
export const logoutUser = async () => {
  const { data } = await api.post('/auth/logout');
  return data;
};

// Gets the currently authenticated user's fresh profile
export const getCurrentUser = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};
