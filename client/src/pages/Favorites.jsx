import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import RecipeCard from '../components/RecipeCard';
import Loader from '../components/Loader';
import * as userService from '../services/userService';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const { data } = await userService.getFavorites();
      setFavorites(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemove = async (recipe) => {
    try {
      await userService.removeFavorite(recipe.id);
      setFavorites((prev) => prev.filter((fav) => String(fav.recipeId) !== String(recipe.id)));
      toast.success('Removed from favorites');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading your favorites..." />;

  return (
    <div className="section">
      <div className="container">
        <h1 className="font-display fs-2 mb-1">Your Favorites</h1>
        <p className="text-muted-brand mb-4">Recipes you&apos;ve saved for later.</p>

        {error && <div className="alert alert-danger">{error}</div>}

        {!error && favorites.length === 0 && (
          <div className="text-center py-5">
            <p className="text-muted-brand fs-5">No favorites yet. Start exploring and tap the heart on a recipe.</p>
          </div>
        )}

        <div className="row g-4">
          {favorites.map((fav) => (
            <div className="col-sm-6 col-lg-3" key={`${fav.source}-${fav.recipeId}`}>
              <RecipeCard
                recipe={{
                  id: fav.recipeId,
                  source: fav.source,
                  title: fav.title,
                  image: fav.image,
                }}
                isFavorite
                onToggleFavorite={handleRemove}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorites;
