const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const cloudinary = require('../config/cloudinary');

// @desc    Update user profile (name, avatar)
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.name = req.body.name || user.name;

  // If an image file was uploaded via multer/cloudinary middleware
  if (req.file) {
    // Remove old avatar from Cloudinary if it exists
    if (user.avatar && user.avatar.public_id) {
      await cloudinary.uploader.destroy(user.avatar.public_id);
    }
    user.avatar = {
      public_id: req.file.filename,
      url: req.file.path,
    };
  }

  const updatedUser = await user.save();

  res.status(200).json({
    success: true,
    _id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    avatar: updatedUser.avatar,
  });
});

// @desc    Change password
// @route   PUT /api/users/change-password
// @access  Private
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    res.status(400);
    throw new Error('Please provide current and new password');
  }

  const user = await User.findById(req.user._id).select('+password');

  if (!(await user.matchPassword(currentPassword))) {
    res.status(401);
    throw new Error('Current password is incorrect');
  }

  if (newPassword.length < 6) {
    res.status(400);
    throw new Error('New password must be at least 6 characters');
  }

  user.password = newPassword;
  await user.save();

  res.status(200).json({
    success: true,
    message: 'Password updated successfully',
  });
});

// @desc    Get favorite recipes (returns stored favorite entries)
// @route   GET /api/users/favorites
// @access  Private
const getFavorites = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('createdRecipes');
  res.status(200).json({ success: true, data: user.favorites });
});

// @desc    Add a recipe (by id/source) to favorites
// @route   POST /api/users/favorites
// @access  Private
const addFavorite = asyncHandler(async (req, res) => {
  const { recipeId, source, title, image } = req.body;

  if (!recipeId || !source) {
    res.status(400);
    throw new Error('recipeId and source are required');
  }

  const user = await User.findById(req.user._id);

  const alreadyExists = user.favorites.some(
    (fav) => String(fav.recipeId) === String(recipeId) && fav.source === source
  );

  if (alreadyExists) {
    res.status(400);
    throw new Error('Recipe already in favorites');
  }

  user.favorites.push({ recipeId, source, title, image });
  await user.save();

  res.status(201).json({ success: true, data: user.favorites });
});

// @desc    Remove a recipe from favorites
// @route   DELETE /api/users/favorites/:recipeId
// @access  Private
const removeFavorite = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  user.favorites = user.favorites.filter(
    (fav) => String(fav.recipeId) !== String(req.params.recipeId)
  );

  await user.save();

  res.status(200).json({ success: true, data: user.favorites });
});

// @desc    Add a recipe to recently viewed (keeps last 10)
// @route   POST /api/users/recently-viewed
// @access  Private
const addRecentlyViewed = asyncHandler(async (req, res) => {
  const { recipeId, source } = req.body;

  if (!recipeId) {
    res.status(400);
    throw new Error('recipeId is required');
  }

  const user = await User.findById(req.user._id);

  // Remove existing entry for this recipe if present, then add to front
  user.recentlyViewed = user.recentlyViewed.filter(
    (item) => String(item.recipeId) !== String(recipeId)
  );

  user.recentlyViewed.unshift({
    recipeId,
    source: source || 'api',
    viewedAt: new Date(),
  });

  // Keep only the 10 most recent
  user.recentlyViewed = user.recentlyViewed.slice(0, 10);

  await user.save();

  res.status(200).json({ success: true, data: user.recentlyViewed });
});

// @desc    Get recently viewed recipes
// @route   GET /api/users/recently-viewed
// @access  Private
const getRecentlyViewed = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.status(200).json({ success: true, data: user.recentlyViewed });
});

module.exports = {
  updateProfile,
  changePassword,
  getFavorites,
  addFavorite,
  removeFavorite,
  addRecentlyViewed,
  getRecentlyViewed,
};
