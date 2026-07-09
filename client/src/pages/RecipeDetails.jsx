import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiClock, FiHeart, FiUser, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import useAuth from '../hooks/useAuth';
import {
  getMealById,
  extractIngredients,
  extractInstructions,
  getYoutubeEmbedUrl,
} from '../services/mealDbService';
import { getRecipeById } from '../services/recipeService';
import * as userService from '../services/userService';
import { difficultyVariant } from '../utils/helpers';

const RecipeDetails = () => {
  const { source, id } = useParams();
  const { isAuthenticated } = useAuth();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const loadRecipe = async () => {
      setLoading(true);
      setError('');
      try {
        if (source === 'api') {
          const meal = await getMealById(id);
          if (!meal) throw new Error('Recipe not found');
          setRecipe({
            id: meal.idMeal,
            source: 'api',
            title: meal.strMeal,
            image: meal.strMealThumb,
            category: meal.strCategory,
            cuisine: meal.strArea,
            ingredients: extractIngredients(meal),
            instructions: extractInstructions(meal).map((text, i) => ({ stepNumber: i + 1, text })),
            youtubeEmbedUrl: getYoutubeEmbedUrl(meal.strYoutube),
          });
        } else {
          const { data } = await getRecipeById(id);
          setRecipe({
            id: data._id,
            source: 'custom',
            title: data.title,
            description: data.description,
            image: data.image?.url,
            category: data.category,
            cuisine: data.cuisine,
            cookingTime: data.cookingTime,
            difficulty: data.difficulty,
            ingredients: data.ingredients.map((ing) => ({ name: ing.name, measure: ing.quantity })),
            instructions: data.instructions,
            youtubeEmbedUrl: getYoutubeEmbedUrl(data.youtubeUrl),
            createdBy: data.createdBy,
          });
        }
      } catch (err) {
        setError(err.message || 'Failed to load recipe');
      } finally {
        setLoading(false);
      }
    };
    loadRecipe();
  }, [source, id]);

  // Track recently viewed + favorite state for logged-in users
  useEffect(() => {
    if (!isAuthenticated || !recipe) return;

    userService.addRecentlyViewed({ recipeId: recipe.id, source: recipe.source }).catch(() => {});

    userService
      .getFavorites()
      .then(({ data }) => {
        setIsFavorite(data.some((fav) => String(fav.recipeId) === String(recipe.id)));
      })
      .catch(() => {});
  }, [isAuthenticated, recipe]);

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      toast.info('Please log in to save favorites');
      return;
    }
    try {
      if (isFavorite) {
        await userService.removeFavorite(recipe.id);
        setIsFavorite(false);
        toast.success('Removed from favorites');
      } else {
        await userService.addFavorite({
          recipeId: recipe.id,
          source: recipe.source,
          title: recipe.title,
          image: recipe.image,
        });
        setIsFavorite(true);
        toast.success('Added to favorites');
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading recipe..." />;

  if (error || !recipe) {
    return (
      <div className="container section text-center">
        <p className="text-danger fs-5">{error || 'Recipe not found'}</p>
        <Link to="/search" className="btn-outline-brand">Back to search</Link>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container">
        <Link to="/search" className="d-inline-flex align-items-center gap-2 text-muted-brand mb-4 fw-semibold">
          <FiArrowLeft /> Back to results
        </Link>

        <div className="row g-4">
          <div className="col-lg-6">
            <div className="rounded-4 overflow-hidden position-relative" style={{ boxShadow: 'var(--shadow-medium)' }}>
              <img src={recipe.image} alt={recipe.title} className="w-100" style={{ objectFit: 'cover', maxHeight: '480px' }} />
              <button
                type="button"
                className="btn position-absolute top-0 end-0 m-3 rounded-circle glass d-flex align-items-center justify-content-center"
                style={{ width: 46, height: 46 }}
                onClick={handleToggleFavorite}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <FiHeart color={isFavorite ? 'var(--color-tomato)' : 'var(--text-primary)'} fill={isFavorite ? 'var(--color-tomato)' : 'none'} size={20} />
              </button>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="d-flex gap-2 flex-wrap mb-3">
              {recipe.category && <span className="badge-brand">{recipe.category}</span>}
              {recipe.cuisine && <span className="badge-brand">{recipe.cuisine}</span>}
              {recipe.difficulty && (
                <span className={`badge bg-${difficultyVariant(recipe.difficulty)}-subtle text-${difficultyVariant(recipe.difficulty)}-emphasis border-0`}>
                  {recipe.difficulty}
                </span>
              )}
            </div>
            <h1 className="font-display fs-1 mb-3">{recipe.title}</h1>
            {recipe.description && <p className="text-muted-brand fs-6 mb-3">{recipe.description}</p>}

            <div className="d-flex gap-4 mb-4">
              {recipe.cookingTime && (
                <span className="d-flex align-items-center gap-2 text-muted-brand">
                  <FiClock /> {recipe.cookingTime} minutes
                </span>
              )}
              {recipe.createdBy?.name && (
                <span className="d-flex align-items-center gap-2 text-muted-brand">
                  <FiUser /> {recipe.createdBy.name}
                </span>
              )}
            </div>

            <h2 className="fs-5 font-display mb-3">Ingredients</h2>
            <ul className="list-unstyled row row-cols-1 row-cols-sm-2 g-2 mb-4">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="col small d-flex gap-2">
                  <span style={{ color: 'var(--color-herb)' }}>●</span>
                  <span>{ing.measure ? `${ing.measure} ` : ''}{ing.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-lg-8">
            <h2 className="fs-4 font-display mb-3">Instructions</h2>
            <ol className="d-flex flex-column gap-3 ps-0" style={{ listStyle: 'none' }}>
              {recipe.instructions.map((step, i) => (
                <li key={i} className="card-surface p-3 d-flex gap-3 align-items-start">
                  <span
                    className="d-flex align-items-center justify-content-center rounded-circle fw-bold flex-shrink-0"
                    style={{ width: 32, height: 32, background: 'var(--accent-primary)', color: 'var(--color-ink)' }}
                  >
                    {step.stepNumber || i + 1}
                  </span>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          </div>

          {recipe.youtubeEmbedUrl && (
            <div className="col-lg-4">
              <h2 className="fs-4 font-display mb-3">Watch it made</h2>
              <div className="ratio ratio-16x9 rounded-4 overflow-hidden">
                <iframe
                  src={recipe.youtubeEmbedUrl}
                  title={`${recipe.title} cooking video`}
                  allowFullScreen
                  style={{ border: 'none' }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
