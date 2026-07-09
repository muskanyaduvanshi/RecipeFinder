const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    avatar: {
      public_id: {
        type: String,
        default: '',
      },
      url: {
        type: String,
        default: 'https://res.cloudinary.com/demo/image/upload/v1/default-avatar.png',
      },
    },
    favorites: [
      {
        recipeId: { type: mongoose.Schema.Types.Mixed, required: true }, // TheMealDB id (string) or custom Recipe ObjectId
        source: { type: String, enum: ['api', 'custom'], default: 'api' },
        title: { type: String },
        image: { type: String },
        addedAt: { type: Date, default: Date.now },
      },
    ],
    recentlyViewed: [
      {
        recipeId: { type: mongoose.Schema.Types.Mixed },
        source: { type: String, enum: ['api', 'custom'], default: 'api' },
        viewedAt: { type: Date, default: Date.now },
      },
    ],
    createdRecipes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Recipe',
      },
    ],
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with hashed password in DB
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
