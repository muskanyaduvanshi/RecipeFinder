import { Link } from 'react-router-dom';
import { FiClock, FiHeart } from 'react-icons/fi';
import { difficultyVariant } from '../utils/helpers';

// recipe: { id, source ('api'|'custom'), title, image, category, cuisine, cookingTime, difficulty }
const RecipeCard = ({ recipe, isFavorite = false, onToggleFavorite }) => {
  const detailPath = `/recipe/${recipe.source}/${recipe.id}`;

  return (
    <div className="card-surface h-100 position-relative fade-in">
      {onToggleFavorite && (
        <button
          type="button"
          className="btn btn-sm position-absolute top-0 end-0 m-2 rounded-circle glass d-flex align-items-center justify-content-center"
          style={{ width: 38, height: 38, zIndex: 2 }}
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(recipe);
          }}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <FiHeart color={isFavorite ? 'var(--color-tomato)' : 'var(--text-primary)'} fill={isFavorite ? 'var(--color-tomato)' : 'none'} />
        </button>
      )}

      <Link to={detailPath} className="text-decoration-none">
        <div style={{ height: '190px', overflow: 'hidden' }}>
          <img
            src={recipe.image}
            alt={recipe.title}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div className="p-3">
          <div className="d-flex gap-2 mb-2 flex-wrap">
            {recipe.category && <span className="badge-brand">{recipe.category}</span>}
            {recipe.cuisine && <span className="badge-brand">{recipe.cuisine}</span>}
          </div>
          <h3 className="fs-6 font-display mb-2 text-truncate" style={{ color: 'var(--text-primary)' }}>
            {recipe.title}
          </h3>
          <div className="d-flex align-items-center justify-content-between">
            {recipe.cookingTime && (
              <span className="small text-muted-brand d-flex align-items-center gap-1">
                <FiClock size={14} /> {recipe.cookingTime} min
              </span>
            )}
            {recipe.difficulty && (
              <span className={`badge bg-${difficultyVariant(recipe.difficulty)}-subtle text-${difficultyVariant(recipe.difficulty)}-emphasis border-0`}>
                {recipe.difficulty}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default RecipeCard;
