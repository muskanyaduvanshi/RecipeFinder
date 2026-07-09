const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a recipe title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    image: {
      public_id: {
        type: String,
        required: true,
      },
      url: {
        type: String,
        required: true,
      },
    },
    ingredients: [
      {
        name: { type: String, required: true },
        quantity: { type: String, required: true },
      },
    ],
    instructions: [
      {
        stepNumber: { type: Number, required: true },
        text: { type: String, required: true },
      },
    ],
    category: {
      type: String,
      required: [true, 'Please add a category'],
      trim: true,
    },
    cuisine: {
      type: String,
      required: [true, 'Please add a cuisine type'],
      trim: true,
    },
    cookingTime: {
      type: Number, // in minutes
      required: [true, 'Please add cooking time'],
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: [true, 'Please add difficulty level'],
    },
    youtubeUrl: {
      type: String,
      default: '',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Text index to support searching by title/category/cuisine
recipeSchema.index({ title: 'text', category: 'text', cuisine: 'text' });

module.exports = mongoose.model('Recipe', recipeSchema);
