/**
 * Seed script — populates MongoDB Atlas with sample users and recipes
 * for demo/testing purposes.
 *
 * Usage:
 *   node seeder.js          -> imports sample data
 *   node seeder.js -d       -> destroys all data
 *
 * Note: sample recipes use placeholder image URLs (via Cloudinary's demo
 * account) since seeding doesn't upload real files through multer.
 */
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Recipe = require('./models/Recipe');

dotenv.config();
connectDB();

const sampleUsers = [
  {
    name: 'Aditi Sharma',
    email: 'aditi@example.com',
    password: 'password123',
    avatar: {
      public_id: '',
      url: 'https://res.cloudinary.com/demo/image/upload/w_200,h_200,c_fill,g_face/woman-avatar.jpg',
    },
  },
  {
    name: 'Marco Rossi',
    email: 'marco@example.com',
    password: 'password123',
    avatar: {
      public_id: '',
      url: 'https://res.cloudinary.com/demo/image/upload/w_200,h_200,c_fill,g_face/man-avatar.jpg',
    },
  },
];

const buildSampleRecipes = (userId) => [
  {
    title: 'Classic Butter Chicken',
    description:
      'A rich and creamy North Indian curry made with tender chicken simmered in a spiced tomato-butter sauce.',
    image: {
      public_id: 'recipefinder/sample_butter_chicken',
      url: 'https://res.cloudinary.com/demo/image/upload/w_800/food/butter-chicken.jpg',
    },
    ingredients: [
      { name: 'Chicken thighs', quantity: '500 g' },
      { name: 'Butter', quantity: '3 tbsp' },
      { name: 'Tomato puree', quantity: '1 cup' },
      { name: 'Heavy cream', quantity: '1/2 cup' },
      { name: 'Garam masala', quantity: '1 tsp' },
      { name: 'Garlic, minced', quantity: '4 cloves' },
    ],
    instructions: [
      { stepNumber: 1, text: 'Marinate the chicken in yogurt and spices for at least 1 hour.' },
      { stepNumber: 2, text: 'Sear the chicken in butter until browned, then set aside.' },
      { stepNumber: 3, text: 'Sauté garlic, add tomato puree, and simmer for 10 minutes.' },
      { stepNumber: 4, text: 'Stir in cream and garam masala, return chicken to the pan.' },
      { stepNumber: 5, text: 'Simmer for 15 minutes until the sauce thickens. Serve with naan.' },
    ],
    category: 'Main Course',
    cuisine: 'Indian',
    cookingTime: 45,
    difficulty: 'Medium',
    youtubeUrl: '',
    createdBy: userId,
  },
  {
    title: 'Classic Margherita Pizza',
    description:
      'A simple, traditional Neapolitan pizza topped with fresh mozzarella, basil, and San Marzano tomatoes.',
    image: {
      public_id: 'recipefinder/sample_margherita',
      url: 'https://res.cloudinary.com/demo/image/upload/w_800/food/margherita-pizza.jpg',
    },
    ingredients: [
      { name: 'Pizza dough', quantity: '1 ball' },
      { name: 'San Marzano tomatoes', quantity: '1/2 cup, crushed' },
      { name: 'Fresh mozzarella', quantity: '125 g' },
      { name: 'Fresh basil leaves', quantity: '6-8 leaves' },
      { name: 'Olive oil', quantity: '2 tbsp' },
    ],
    instructions: [
      { stepNumber: 1, text: 'Preheat oven to its highest setting with a pizza stone inside.' },
      { stepNumber: 2, text: 'Stretch the dough into a 12-inch round.' },
      { stepNumber: 3, text: 'Spread crushed tomatoes evenly, leaving a border for the crust.' },
      { stepNumber: 4, text: 'Tear mozzarella over the top and drizzle with olive oil.' },
      { stepNumber: 5, text: 'Bake for 7-9 minutes until the crust is charred in spots. Top with basil.' },
    ],
    category: 'Main Course',
    cuisine: 'Italian',
    cookingTime: 30,
    difficulty: 'Easy',
    youtubeUrl: '',
    createdBy: userId,
  },
];

const importData = async () => {
  try {
    await User.deleteMany();
    await Recipe.deleteMany();

    const createdUsers = await User.create(sampleUsers);
    const recipesForUser1 = buildSampleRecipes(createdUsers[0]._id);

    const insertedRecipes = await Recipe.insertMany(recipesForUser1);

    // Keep createdRecipes in sync, matching the behavior of the live API
    await User.findByIdAndUpdate(createdUsers[0]._id, {
      $push: { createdRecipes: { $each: insertedRecipes.map((r) => r._id) } },
    });

    console.log('Sample data imported successfully!');
    console.log('Sample login credentials:');
    console.log('  Email: aditi@example.com  | Password: password123');
    console.log('  Email: marco@example.com  | Password: password123');
    process.exit();
  } catch (error) {
    console.error(`Error importing data: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Recipe.deleteMany();
    console.log('All data destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error destroying data: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
