import api from './api';

// Fetches paginated/filterable custom recipes stored in MongoDB
export const getRecipes = async (params = {}) => {
  const { data } = await api.get('/recipes', { params });
  return data;
};

// Fetches a single custom recipe by its MongoDB ID
export const getRecipeById = async (id) => {
  const { data } = await api.get(`/recipes/${id}`);
  return data;
};

// Fetches recipes created by the logged-in user
export const getMyRecipes = async () => {
  const { data } = await api.get('/recipes/user/my-recipes');
  return data;
};

// Builds a FormData payload from a recipe form object
const buildRecipeFormData = (recipe) => {
  const formData = new FormData();
  formData.append('title', recipe.title);
  formData.append('description', recipe.description);
  formData.append('category', recipe.category);
  formData.append('cuisine', recipe.cuisine);
  formData.append('cookingTime', recipe.cookingTime);
  formData.append('difficulty', recipe.difficulty);
  formData.append('youtubeUrl', recipe.youtubeUrl || '');
  formData.append('ingredients', JSON.stringify(recipe.ingredients));
  formData.append('instructions', JSON.stringify(recipe.instructions));
  if (recipe.imageFile) {
    formData.append('image', recipe.imageFile);
  }
  return formData;
};

// Creates a new custom recipe (multipart/form-data with image)
export const createRecipe = async (recipe) => {
  const formData = buildRecipeFormData(recipe);
  const { data } = await api.post('/recipes', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

// Updates an existing custom recipe
export const updateRecipe = async (id, recipe) => {
  const formData = buildRecipeFormData(recipe);
  const { data } = await api.put(`/recipes/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

// Deletes a custom recipe by ID
export const deleteRecipe = async (id) => {
  const { data } = await api.delete(`/recipes/${id}`);
  return data;
};
// Search recipes stored in MongoDB
export const searchRecipes = async (keyword) => {
  const { data } = await api.get("/recipes", {
    params: {
      keyword,
      limit: 100,
    },
  });

  return data.data;
};