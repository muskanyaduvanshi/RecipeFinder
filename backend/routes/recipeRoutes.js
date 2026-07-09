const express = require('express');
const router = express.Router();
const {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  getMyRecipes,
} = require('../controllers/recipeController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Specific route must come before the dynamic ":id" route
router.get('/user/my-recipes', protect, getMyRecipes);

router.get('/', getRecipes);
router.post('/', protect, upload.single('image'), createRecipe);

router.get('/:id', getRecipeById);
router.put('/:id', protect, upload.single('image'), updateRecipe);
router.delete('/:id', protect, deleteRecipe);

module.exports = router;
