const asyncHandler = require('express-async-handler');
const Recipe = require('../models/Recipe');
const User = require('../models/User');
const cloudinary = require('../config/cloudinary');

// @desc    Get all custom recipes with search, filter, and pagination
// @route   GET /api/recipes
// @access  Public
const getRecipes = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  const query = {};

  if (req.query.keyword) {
    query.$text = { $search: req.query.keyword };
  }
  if (req.query.category) {
    query.category = new RegExp(`^${req.query.category}$`, 'i');
  }
  if (req.query.cuisine) {
    query.cuisine = new RegExp(`^${req.query.cuisine}$`, 'i');
  }
  if (req.query.ingredient) {
    query['ingredients.name'] = new RegExp(req.query.ingredient, 'i');
  }

  const total = await Recipe.countDocuments(query);
  const recipes = await Recipe.find(query)
    .populate('createdBy', 'name avatar')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: recipes.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: recipes,
  });
});

// @desc    Get single custom recipe by ID
// @route   GET /api/recipes/:id
// @access  Public
const getRecipeById = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id).populate(
    'createdBy',
    'name avatar'
  );

  if (!recipe) {
    res.status(404);
    throw new Error('Recipe not found');
  }

  res.status(200).json({ success: true, data: recipe });
});

// @desc    Create a new custom recipe
// @route   POST /api/recipes
// @access  Private
const createRecipe = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    ingredients,
    instructions,
    category,
    cuisine,
    cookingTime,
    difficulty,
    youtubeUrl,
  } = req.body;

  if (!req.file) {
    res.status(400);
    throw new Error('Please upload a recipe image');
  }

  // ingredients/instructions arrive as JSON strings from multipart form-data
  const parsedIngredients =
    typeof ingredients === 'string' ? JSON.parse(ingredients) : ingredients;
  const parsedInstructions =
    typeof instructions === 'string' ? JSON.parse(instructions) : instructions;

  const recipe = await Recipe.create({
    title,
    description,
    image: {
      public_id: req.file.filename,
      url: req.file.path,
    },
    ingredients: parsedIngredients,
    instructions: parsedInstructions,
    category,
    cuisine,
    cookingTime,
    difficulty,
    youtubeUrl: youtubeUrl || '',
    createdBy: req.user._id,
  });

  // Keep the user's createdRecipes array in sync
  await User.findByIdAndUpdate(req.user._id, { $push: { createdRecipes: recipe._id } });

  res.status(201).json({ success: true, data: recipe });
});

// @desc    Update a custom recipe
// @route   PUT /api/recipes/:id
// @access  Private (owner only)
const updateRecipe = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) {
    res.status(404);
    throw new Error('Recipe not found');
  }

  if (recipe.createdBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this recipe');
  }

  const {
    title,
    description,
    ingredients,
    instructions,
    category,
    cuisine,
    cookingTime,
    difficulty,
    youtubeUrl,
  } = req.body;

  if (title) recipe.title = title;
  if (description) recipe.description = description;
  if (category) recipe.category = category;
  if (cuisine) recipe.cuisine = cuisine;
  if (cookingTime) recipe.cookingTime = cookingTime;
  if (difficulty) recipe.difficulty = difficulty;
  if (youtubeUrl !== undefined) recipe.youtubeUrl = youtubeUrl;
  if (ingredients) {
    recipe.ingredients =
      typeof ingredients === 'string' ? JSON.parse(ingredients) : ingredients;
  }
  if (instructions) {
    recipe.instructions =
      typeof instructions === 'string' ? JSON.parse(instructions) : instructions;
  }

  // Replace image only if a new one was uploaded
  if (req.file) {
    if (recipe.image && recipe.image.public_id) {
      await cloudinary.uploader.destroy(recipe.image.public_id);
    }
    recipe.image = {
      public_id: req.file.filename,
      url: req.file.path,
    };
  }

  const updatedRecipe = await recipe.save();

  res.status(200).json({ success: true, data: updatedRecipe });
});

// @desc    Delete a custom recipe
// @route   DELETE /api/recipes/:id
// @access  Private (owner only)
const deleteRecipe = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) {
    res.status(404);
    throw new Error('Recipe not found');
  }

  if (recipe.createdBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to delete this recipe');
  }

  if (recipe.image && recipe.image.public_id) {
    await cloudinary.uploader.destroy(recipe.image.public_id);
  }

  await recipe.deleteOne();

  // Keep the user's createdRecipes array in sync
  await User.findByIdAndUpdate(recipe.createdBy, { $pull: { createdRecipes: recipe._id } });

  res.status(200).json({ success: true, message: 'Recipe deleted successfully' });
});

// @desc    Get all recipes created by the logged-in user
// @route   GET /api/recipes/user/my-recipes
// @access  Private
const getMyRecipes = asyncHandler(async (req, res) => {
  const recipes = await Recipe.find({ createdBy: req.user._id }).sort({
    createdAt: -1,
  });

  res.status(200).json({ success: true, count: recipes.length, data: recipes });
});

module.exports = {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  getMyRecipes,
};
