import api from './api';

// Updates profile name and/or avatar image (multipart/form-data)
export const updateProfile = async ({ name, avatarFile }) => {
  const formData = new FormData();
  if (name) formData.append('name', name);
  if (avatarFile) formData.append('avatar', avatarFile);

  const { data } = await api.put('/users/profile', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

// Changes the current user's password
export const changePassword = async (payload) => {
  const { data } = await api.put('/users/change-password', payload);
  return data;
};

// Fetches the user's saved favorite recipes
export const getFavorites = async () => {
  const { data } = await api.get('/users/favorites');
  return data;
};

// Adds a recipe to favorites. source is 'api' (TheMealDB) or 'custom'
export const addFavorite = async ({ recipeId, source, title, image }) => {
  const { data } = await api.post('/users/favorites', {
    recipeId,
    source,
    title,
    image,
  });
  return data;
};

// Removes a recipe from favorites by its id
export const removeFavorite = async (recipeId) => {
  const { data } = await api.delete(`/users/favorites/${recipeId}`);
  return data;
};

// Records a recipe as recently viewed
export const addRecentlyViewed = async ({ recipeId, source }) => {
  const { data } = await api.post('/users/recently-viewed', { recipeId, source });
  return data;
};

// Fetches the user's recently viewed recipes
export const getRecentlyViewed = async () => {
  const { data } = await api.get('/users/recently-viewed');
  return data;
};
