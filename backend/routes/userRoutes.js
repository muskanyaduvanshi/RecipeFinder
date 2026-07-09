const express = require('express');
const router = express.Router();
const {
  updateProfile,
  changePassword,
  getFavorites,
  addFavorite,
  removeFavorite,
  addRecentlyViewed,
  getRecentlyViewed,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.put('/profile', protect, upload.single('avatar'), updateProfile);
router.put('/change-password', protect, changePassword);

router.get('/favorites', protect, getFavorites);
router.post('/favorites', protect, addFavorite);
router.delete('/favorites/:recipeId', protect, removeFavorite);

router.get('/recently-viewed', protect, getRecentlyViewed);
router.post('/recently-viewed', protect, addRecentlyViewed);

module.exports = router;
