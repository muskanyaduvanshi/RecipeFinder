# 🍲 RecipeFinder

A full-stack **MERN** (MongoDB, Express, React, Node.js) recipe discovery and sharing
application. Search thousands of public recipes via TheMealDB, save your favorites,
and publish your own recipes — complete with JWT authentication, Cloudinary image
uploads, dark mode, and a fully responsive UI.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Folder Structure](#folder-structure)
3. [Prerequisites](#prerequisites)
4. [Installation & Running Locally](#installation--running-locally)
5. [Environment Variables](#environment-variables)
6. [MongoDB Atlas Setup](#mongodb-atlas-setup)
7. [Cloudinary Setup](#cloudinary-setup)
8. [Sample Data & Seeding](#sample-data--seeding)
9. [API Documentation](#api-documentation)
10. [Deployment Guide](#deployment-guide-vercel--render)
11. [Testing Instructions](#testing-instructions)
12. [Screenshots](#screenshots)
13. [Final Verification Checklist](#final-verification-checklist)
14. [Known Limitations](#known-limitations)

---

## Tech Stack

| Layer          | Technology                                             |
|----------------|---------------------------------------------------------|
| Frontend       | React 18, React Router DOM 6, Axios, Bootstrap 5, React Icons, Context API |
| Backend        | Node.js, Express.js                                     |
| Database       | MongoDB Atlas + Mongoose                                 |
| Auth           | JWT + bcryptjs                                            |
| Image Storage  | Cloudinary                                                |
| External API   | [TheMealDB](https://www.themealdb.com/api.php) (public recipes) |
| Build Tool     | Vite                                                      |
| Deployment     | Vercel (frontend) + Render (backend)                     |

---

## Folder Structure

```
RecipeFinder/
├── backend/
│   ├── config/
│   │   ├── db.js                  # MongoDB connection
│   │   └── cloudinary.js          # Cloudinary SDK config
│   ├── controllers/
│   │   ├── authController.js      # register, login, logout, getMe
│   │   ├── userController.js      # profile, password, favorites, recently viewed
│   │   └── recipeController.js    # CRUD for custom recipes
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT protect middleware
│   │   ├── errorMiddleware.js     # centralized error handling
│   │   └── uploadMiddleware.js    # Multer + Cloudinary storage
│   ├── models/
│   │   ├── User.js
│   │   └── Recipe.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   └── recipeRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── seeder.js                  # sample data import/destroy script
│   ├── server.js                  # Express app entry point
│   ├── .env.example
│   └── package.json
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx, Footer.jsx, Hero.jsx, SearchBar.jsx
│   │   │   ├── RecipeCard.jsx, CategoryCard.jsx, RecipeForm.jsx
│   │   │   ├── Loader.jsx, SkeletonCard.jsx, Pagination.jsx
│   │   │   ├── Modal.jsx, Toast.jsx, ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx, Login.jsx, Register.jsx, Profile.jsx
│   │   │   ├── Dashboard.jsx, Favorites.jsx, RecipeDetails.jsx
│   │   │   ├── SearchResults.jsx, CreateRecipe.jsx, EditRecipe.jsx
│   │   │   ├── About.jsx, Contact.jsx, NotFound.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx    # global auth state
│   │   │   └── ThemeContext.jsx   # dark mode state
│   │   ├── hooks/
│   │   │   ├── useAuth.js, useTheme.js, useDebounce.js
│   │   ├── services/
│   │   │   ├── api.js             # Axios instance + JWT interceptor
│   │   │   ├── authService.js, userService.js, recipeService.js
│   │   │   └── mealDbService.js   # TheMealDB integration
│   │   ├── utils/
│   │   │   ├── validators.js, helpers.js
│   │   ├── styles/
│   │   │   ├── variables.css      # design tokens (colors, type, radius)
│   │   │   └── global.css         # glassmorphism, animations, utilities
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json                   # root convenience scripts
└── README.md
```

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A free **MongoDB Atlas** account
- A free **Cloudinary** account
- Git

---

## Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/recipefinder.git
cd recipefinder

# 2. Install dependencies for both backend and frontend
npm run install:all
# (equivalent to: cd backend && npm install && cd ../client && npm install)

# 3. Configure environment variables (see next section)
cp backend/.env.example backend/.env
cp client/.env.example client/.env
# then edit both .env files with your real credentials

# 4. (Optional) Seed the database with sample users and recipes
npm run seed

# 5. Run both servers concurrently from the root
npm run dev
# Backend: http://localhost:5000
# Frontend: http://localhost:5173

# --- OR run them separately in two terminals ---
cd backend && npm run dev
cd client && npm run dev
```

---

## Environment Variables

### `backend/.env`

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

### `client/.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_MEALDB_BASE_URL=https://www.themealdb.com/api/json/v1/1
```

> **Never commit real `.env` files.** Only `.env.example` files are tracked in git (enforced via `.gitignore`).

---

## MongoDB Atlas Setup

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas/register) and create a free account.
2. Click **Build a Database** → choose the **M0 Free** tier → pick a cloud provider/region close to you.
3. Under **Security → Database Access**, create a database user with a username and password (save these).
4. Under **Security → Network Access**, click **Add IP Address**:
   - For local development, add your current IP, or
   - For deployment (Render), add `0.0.0.0/0` (allow access from anywhere) since Render's IPs aren't static.
5. Go to **Database → Connect → Drivers**, copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<username>` and `<password>` with your database user credentials, and append a database name before the `?`, e.g. `/recipefinder?`.
7. Paste the final string into `MONGO_URI` in `backend/.env`.

---

## Cloudinary Setup

1. Sign up for free at [cloudinary.com](https://cloudinary.com/users/register/free).
2. From the Cloudinary **Dashboard**, copy:
   - **Cloud Name**
   - **API Key**
   - **API Secret**
3. Paste these into `backend/.env` as `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.
4. No bucket/folder setup is required — the app automatically uploads to a `recipefinder/` folder on first upload (configured in `middleware/uploadMiddleware.js`).

---

## Sample Data & Seeding

The backend includes `backend/seeder.js`, which populates the database with sample users and recipes.

```bash
# Import sample data
npm run seed
# or: node backend/seeder.js

# Wipe all data
npm run seed:destroy
# or: node backend/seeder.js -d
```

### Sample Users Created

| Name          | Email               | Password      |
|---------------|----------------------|----------------|
| Aditi Sharma  | aditi@example.com    | password123    |
| Marco Rossi   | marco@example.com    | password123    |

### Sample Recipes Created

- **Classic Butter Chicken** — Indian, Main Course, Medium, 45 min (owned by Aditi Sharma)
- **Classic Margherita Pizza** — Italian, Main Course, Easy, 30 min (owned by Aditi Sharma)

Use these credentials to log in immediately after seeding and explore the Dashboard, Favorites, and Edit/Delete flows without manually creating an account.

---

## API Documentation

Base URL (local): `http://localhost:5000/api`

### Auth Routes — `/api/auth`

| Method | Endpoint         | Access  | Description                        |
|--------|------------------|---------|-------------------------------------|
| POST   | `/register`      | Public  | Register a new user. Body: `{ name, email, password }` |
| POST   | `/login`         | Public  | Log in. Body: `{ email, password }` |
| POST   | `/logout`        | Private | Logs out the current user (client clears token) |
| GET    | `/me`            | Private | Get the current authenticated user  |

### User Routes — `/api/users`

| Method | Endpoint                   | Access  | Description                                  |
|--------|-----------------------------|---------|-----------------------------------------------|
| PUT    | `/profile`                 | Private | Update name/avatar. `multipart/form-data`: `name`, `avatar` (file) |
| PUT    | `/change-password`         | Private | Body: `{ currentPassword, newPassword }`     |
| GET    | `/favorites`               | Private | List saved favorites                          |
| POST   | `/favorites`                | Private | Add a favorite. Body: `{ recipeId, source, title, image }` |
| DELETE | `/favorites/:recipeId`     | Private | Remove a favorite                             |
| GET    | `/recently-viewed`         | Private | List recently viewed recipes (max 10)         |
| POST   | `/recently-viewed`          | Private | Record a viewed recipe. Body: `{ recipeId, source }` |

### Recipe Routes — `/api/recipes` (custom, MongoDB-stored recipes)

| Method | Endpoint             | Access          | Description                                                        |
|--------|-----------------------|-----------------|----------------------------------------------------------------------|
| GET    | `/`                   | Public          | List recipes. Query: `page`, `limit`, `keyword`, `category`, `cuisine`, `ingredient` |
| GET    | `/:id`                | Public          | Get a single recipe by ID                                            |
| POST   | `/`                   | Private         | Create a recipe. `multipart/form-data`: `title`, `description`, `category`, `cuisine`, `cookingTime`, `difficulty`, `youtubeUrl`, `ingredients` (JSON string), `instructions` (JSON string), `image` (file) |
| PUT    | `/:id`                | Private (owner) | Update a recipe (same body shape as create; all fields optional)     |
| DELETE | `/:id`                | Private (owner) | Delete a recipe                                                       |
| GET    | `/user/my-recipes`    | Private         | List recipes created by the logged-in user                           |

**Authentication:** Private routes require an `Authorization: Bearer <token>` header. The frontend's `services/api.js` attaches this automatically from the stored session.

### TheMealDB Integration (frontend-only, no backend proxy)

Handled directly by `client/src/services/mealDbService.js`:
- `search.php?s=` — search by name
- `filter.php?c=` — filter by category
- `filter.php?i=` — filter by main ingredient
- `filter.php?a=` — filter by cuisine/area
- `lookup.php?i=` — full recipe details
- `categories.php` — category list for the homepage

---

## Deployment Guide (Vercel + Render)

### Backend → Render

1. Push your code to a GitHub repository.
2. Go to [render.com](https://render.com) → **New → Web Service** → connect your repo.
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. Add environment variables (from `backend/.env`) under **Environment**:
   `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRE`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLIENT_URL` (set this to your Vercel URL once deployed), `NODE_ENV=production`.
5. Click **Create Web Service**. Render will build and deploy; note the resulting URL (e.g. `https://recipefinder-api.onrender.com`).
6. In MongoDB Atlas Network Access, ensure `0.0.0.0/0` is allowed (Render uses dynamic IPs on the free tier).

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the same repo.
2. Configure:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add environment variable:
   - `VITE_API_BASE_URL` = `https://recipefinder-api.onrender.com/api` (your Render URL + `/api`)
   - `VITE_MEALDB_BASE_URL` = `https://www.themealdb.com/api/json/v1/1`
4. Click **Deploy**. Note the resulting URL (e.g. `https://recipefinder.vercel.app`).
5. Go back to Render and update the backend's `CLIENT_URL` env var to this Vercel URL, then redeploy the backend (so CORS allows requests from production).

### Post-Deployment Checklist

- [ ] Visit the Vercel URL and confirm the homepage loads with categories/featured recipes
- [ ] Register a new account — confirms frontend ↔ backend ↔ MongoDB Atlas connectivity
- [ ] Upload an avatar/recipe image — confirms Cloudinary connectivity
- [ ] Check browser dev tools console/network tab for CORS errors

---

## Testing Instructions

This project does not include an automated test suite (out of scope for the assignment), but here is a structured manual test pass covering every feature:

### 1. Authentication Flow
1. Go to `/register`, submit invalid data (short password, mismatched confirm password) → inline validation errors should appear, no request sent.
2. Register with valid data → should redirect to `/dashboard`, JWT stored in `localStorage` under `rf_user`, toast confirms success.
3. Log out → should clear session; protected pages (`/dashboard`, `/favorites`, `/profile`) should now redirect to `/login`.
4. Log back in with the same credentials → should succeed and restore the session.
5. Refresh the page while logged in → session should persist (rehydrated from `localStorage` in `AuthContext`).

### 2. TheMealDB Search
1. On the homepage, use the search bar to search "chicken" by Name → should navigate to `/search?name=chicken` and show results.
2. Switch search type to Category, search "Seafood" → results update accordingly (note: category/ingredient/cuisine filter results won't show category/cuisine badges, since TheMealDB's filter endpoint only returns id/name/thumbnail — this is expected).
3. Click into a result → `/recipe/api/<id>` should show full ingredients, instructions, and an embedded YouTube video if available.

### 3. Custom Recipe CRUD
1. While logged in, go to `/create-recipe`, fill out the form (title, description, category, cuisine, time, difficulty, at least one ingredient/step, an image) → submit.
2. Should redirect to the new recipe's detail page (`/recipe/custom/<id>`).
3. Go to `/dashboard` → the new recipe should appear in "My Recipes".
4. Click the edit icon → modify a field → save → confirm the change reflects on the detail page.
5. Click delete → confirm modal appears → confirm deletion → recipe disappears from the dashboard table.

### 4. Favorites
1. On any recipe detail page, click the heart icon (must be logged in — logged-out users see a toast prompting login).
2. Go to `/favorites` → the recipe should appear.
3. Click the heart again (or remove from the Favorites page) → it should disappear from the list.

### 5. Profile
1. Go to `/profile`, change your name and/or avatar → save → confirm the navbar avatar/name updates immediately.
2. Change your password → log out → log back in with the new password to confirm it took effect.

### 6. Responsive Design
1. Open browser dev tools, toggle device toolbar.
2. Test at mobile (375px), tablet (768px), and desktop (1440px) widths.
3. Confirm the navbar collapses into a hamburger menu below the `lg` breakpoint, recipe grids reflow from 4 → 2 → 1 columns, and the search bar remains usable at all sizes.

### 7. Dark Mode
1. Toggle the sun/moon icon in the navbar → theme should switch instantly and persist on refresh (`localStorage.rf_theme`).

### 8. Error Handling
1. Try submitting the create-recipe form with missing required fields → inline errors, no request sent.
2. Stop the backend server and try logging in → a toast/alert should show a graceful error instead of a blank crash.
3. Visit a nonexistent route (e.g. `/this-does-not-exist`) → the 404 page should render.

---

## Screenshots

> Screenshots are not included in this generated deliverable. Suggested shots to capture once you run the app locally, saved into a `docs/screenshots/` folder and linked below:

```
docs/screenshots/
├── home.png              # Hero + categories + featured recipes
├── search-results.png    # Search results grid
├── recipe-details.png    # Recipe detail with ingredients/instructions/video
├── login.png
├── register.png
├── dashboard.png          # My Recipes table
├── create-recipe.png
├── favorites.png
├── profile.png
├── dark-mode.png
└── mobile-view.png
```

Add them to this README like:
```markdown
![Home Page](docs/screenshots/home.png)
```

---

## Final Verification Checklist

### Backend
- [x] All controller functions exported and match route imports exactly
- [x] All backend `.js` files pass `node --check` (syntax verified)
- [x] JWT auth: token generated on register/login, verified via `authMiddleware.protect`, attached user available as `req.user`
- [x] Passwords hashed via bcrypt `pre('save')` hook, excluded from queries by default (`select: false`), explicitly selected only for login/password-change
- [x] CRUD for custom recipes: Create (owner-only via `req.user._id`), Read (public), Update (owner-check via `createdBy` comparison), Delete (owner-check + Cloudinary image cleanup)
- [x] `User.createdRecipes` kept in sync on recipe create/delete
- [x] Centralized error handling for CastError, duplicate keys, and Mongoose validation errors
- [x] CORS configured to only allow the configured `CLIENT_URL`

### Frontend
- [x] Every import path resolves to a real file (verified programmatically)
- [x] Every named import matches an actual named export (verified programmatically)
- [x] Every page/component file has a default export matching its filename (Context files intentionally use named exports, consumed correctly in `main.jsx`)
- [x] All 13 required pages implemented: Home, Login, Register, Profile, Dashboard, Favorites, Recipe Details, Search Results, Create Recipe, Edit Recipe, About, Contact, 404
- [x] All 10 required reusable components implemented: Navbar, Footer, Hero, SearchBar, RecipeCard, CategoryCard, Loader, Pagination, Toast, Modal (plus SkeletonCard, RecipeForm, ProtectedRoute as supporting pieces)
- [x] Protected routes redirect unauthenticated users to `/login` and preserve intended destination
- [x] JWT persisted in `localStorage`, auto-attached to every Axios request via interceptor, cleared on 401
- [x] TheMealDB integration: search by name/category/ingredient/cuisine, detail lookup, YouTube embed conversion, ingredient/instruction parsing
- [x] Dark mode via `ThemeContext`, persisted, applied via `data-theme` attribute + CSS variables
- [x] Responsive grid layouts (Bootstrap `row`/`col-*` breakpoints) verified across mobile/tablet/desktop
- [x] Loading states: full-page spinner (`Loader`) and skeleton cards (`SkeletonCard`) for grid loading
- [x] Form validation on Login, Register, Contact, and Recipe forms with inline error messages
- [x] Toast notifications wired for all major actions (auth, favorites, CRUD, errors)

### Project-Level
- [x] `.env.example` present for both `backend` and `client`, real `.env` files git-ignored
- [x] Root `package.json` with convenience install/dev/seed scripts
- [x] Seed script with 2 sample users and 2 sample recipes, runnable via `npm run seed`
- [x] README covers setup, environment variables, MongoDB Atlas + Cloudinary account setup, API reference, deployment steps, and manual test plan

---

## Known Limitations

These are deliberate scope boundaries for a portfolio/college project, not oversights:

- **No automated test suite** (Jest/RTL/Supertest) — manual test plan provided instead; adding automated tests is a natural next step.
- **Contact form doesn't send real email** — there's no backend endpoint for it in this project's scope; it validates and shows a success toast client-side only. Wiring it to a mail service (e.g. Nodemailer + SMTP) would be the production follow-up.
- **TheMealDB filter endpoints** (`filter.php` by category/ingredient/cuisine) only return `id`, `name`, and `thumbnail` — no category/cuisine metadata — so result cards from those searches won't show category/cuisine badges. This is a constraint of the third-party API, not a bug.
- **Render free tier cold starts**: the backend may take 30–60 seconds to respond on first request after inactivity.
