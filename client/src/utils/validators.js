// Validates an email address format
export const isValidEmail = (email) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email);

// Validates password strength (min 6 chars)
export const isValidPassword = (password) => Boolean(password) && password.length >= 6;

// Validates a YouTube URL (optional field, but must be valid if provided)
export const isValidYoutubeUrl = (url) => {
  if (!url) return true;
  return /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{11}/.test(url);
};

// Runs the Register form through validation rules, returns an errors object
export const validateRegisterForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address';
  if (!isValidPassword(password)) errors.password = 'Password must be at least 6 characters';
  if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
  return errors;
};

// Runs the Login form through validation rules
export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address';
  if (!password) errors.password = 'Password is required';
  return errors;
};

// Validates a recipe creation/edit form
export const validateRecipeForm = (recipe) => {
  const errors = {};
  if (!recipe.title || recipe.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters';
  }
  if (!recipe.description || recipe.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters';
  }
  if (!recipe.category) errors.category = 'Please select a category';
  if (!recipe.cuisine) errors.cuisine = 'Please select a cuisine';
  if (!recipe.cookingTime || Number(recipe.cookingTime) <= 0) {
    errors.cookingTime = 'Please enter a valid cooking time';
  }
  if (!recipe.difficulty) errors.difficulty = 'Please select a difficulty level';
  if (!recipe.ingredients || recipe.ingredients.length === 0) {
    errors.ingredients = 'Add at least one ingredient';
  }
  if (!recipe.instructions || recipe.instructions.length === 0) {
    errors.instructions = 'Add at least one instruction step';
  }
  if (recipe.youtubeUrl && !isValidYoutubeUrl(recipe.youtubeUrl)) {
    errors.youtubeUrl = 'Please enter a valid YouTube URL';
  }
  return errors;
};
