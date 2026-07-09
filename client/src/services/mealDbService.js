import axios from 'axios';

const MEALDB_BASE_URL =
  import.meta.env.VITE_MEALDB_BASE_URL || 'https://www.themealdb.com/api/json/v1/1';

const mealDb = axios.create({ baseURL: MEALDB_BASE_URL });

// Searches meals by name
export const searchMealsByName = async (name) => {
  const { data } = await mealDb.get('/search.php', { params: { s: name } });
  return data.meals || [];
};

// Filters meals by category (e.g., 'Seafood')
export const filterMealsByCategory = async (category) => {
  const { data } = await mealDb.get('/filter.php', { params: { c: category } });
  return data.meals || [];
};

// Filters meals by main ingredient (e.g., 'chicken_breast')
export const filterMealsByIngredient = async (ingredient) => {
  const { data } = await mealDb.get('/filter.php', { params: { i: ingredient } });
  return data.meals || [];
};

// Filters meals by cuisine/area (e.g., 'Italian')
export const filterMealsByCuisine = async (cuisine) => {
  const { data } = await mealDb.get('/filter.php', { params: { a: cuisine } });
  return data.meals || [];
};

// Looks up full meal details by TheMealDB id
export const getMealById = async (id) => {
  const { data } = await mealDb.get('/lookup.php', { params: { i: id } });
  return data.meals ? data.meals[0] : null;
};

// Fetches a random meal (used for featured/hero content)
export const getRandomMeal = async () => {
  const { data } = await mealDb.get('/random.php');
  return data.meals ? data.meals[0] : null;
};

// Fetches the list of all categories with images/descriptions
export const getCategories = async () => {
  const { data } = await mealDb.get('/categories.php');
  return data.categories || [];
};

// Fetches the list of all cuisines/areas
export const getCuisines = async () => {
  const { data } = await mealDb.get('/list.php', { params: { a: 'list' } });
  return data.meals || [];
};

// Transforms TheMealDB's flat ingredient1..20 fields into a clean array
export const extractIngredients = (meal) => {
  if (!meal) return [];
  const ingredients = [];
  for (let i = 1; i <= 20; i += 1) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      ingredients.push({ name: name.trim(), measure: measure ? measure.trim() : '' });
    }
  }
  return ingredients;
};

// Splits TheMealDB's instructions blob into readable steps
export const extractInstructions = (meal) => {
  if (!meal || !meal.strInstructions) return [];
  return meal.strInstructions
    .split(/\r?\n/)
    .map((step) => step.trim())
    .filter(Boolean);
};

// Converts a full YouTube URL into an embeddable URL
export const getYoutubeEmbedUrl = (youtubeUrl) => {
  if (!youtubeUrl) return null;
  const match = youtubeUrl.match(/(?:v=|\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
};
