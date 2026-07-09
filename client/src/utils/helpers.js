// Truncates text to a max length, appending an ellipsis if cut
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  return text.length > maxLength ? `${text.slice(0, maxLength).trim()}...` : text;
};

// Formats cooking time in minutes into a human-friendly string
export const formatCookingTime = (minutes) => {
  if (!minutes) return 'N/A';
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}h ${rest}m` : `${hours}h`;
};

// Returns a Bootstrap-friendly color class based on difficulty level
export const difficultyVariant = (difficulty) => {
  switch (difficulty) {
    case 'Easy':
      return 'success';
    case 'Medium':
      return 'warning';
    case 'Hard':
      return 'danger';
    default:
      return 'secondary';
  }
};

// Normalizes a TheMealDB meal object into the shape RecipeCard expects
export const normalizeMealDbRecipe = (meal) => ({
  id: meal.idMeal,
  source: 'api',
  title: meal.strMeal,
  image: meal.strMealThumb,
  category: meal.strCategory || '',
  cuisine: meal.strArea || '',
});

// Normalizes a custom (MongoDB) recipe object into the shape RecipeCard expects
export const normalizeCustomRecipe = (recipe) => ({
  id: recipe._id,
  source: 'custom',
  title: recipe.title,
  image: recipe.image?.url,
  category: recipe.category,
  cuisine: recipe.cuisine,
  cookingTime: recipe.cookingTime,
  difficulty: recipe.difficulty,
});

// Safely reads and parses the persisted user session
export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem('rf_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};
