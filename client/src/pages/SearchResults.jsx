import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import SkeletonCard from '../components/SkeletonCard';
import Pagination from '../components/Pagination';
import {
  searchMealsByName,
  filterMealsByCategory,
  filterMealsByIngredient,
  filterMealsByCuisine,
} from '../services/mealDbService';

import { searchRecipes } from '../services/recipeService';
import { normalizeMealDbRecipe } from '../utils/helpers';

const PAGE_SIZE = 12;

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const { type, query } = useMemo(() => {
    for (const key of ['name', 'category', 'ingredient', 'cuisine']) {
      if (searchParams.get(key)) {
        return { type: key, query: searchParams.get(key) };
      }
    }
    return { type: 'name', query: '' };
  }, [searchParams]);

  useEffect(() => {
    const runSearch = async () => {
      if (!query) {
        setResults([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      setCurrentPage(1);
      try {
        let customRecipes = [];
let mealDbRecipes = [];

if (type === 'name') {
  customRecipes = await searchRecipes(query);

  customRecipes = customRecipes.map(recipe => ({
    id: recipe._id,
    source: 'custom',
    title: recipe.title,
    image: recipe.image.url,
    category: recipe.category,
    cuisine: recipe.cuisine,
    cookingTime: recipe.cookingTime,
    difficulty: recipe.difficulty,
  }));

  mealDbRecipes = await searchMealsByName(query);
}
else if (type === 'category') {
  mealDbRecipes = await filterMealsByCategory(query);
}
else if (type === 'ingredient') {
  mealDbRecipes = await filterMealsByIngredient(query);
}
else if (type === 'cuisine') {
  mealDbRecipes = await filterMealsByCuisine(query);
}

setResults([
  ...customRecipes,
  ...(mealDbRecipes || []).map(normalizeMealDbRecipe),
]);
      } catch (err) {
        setError(err.message || 'Failed to fetch recipes');
      } finally {
        setLoading(false);
      }
    };
    runSearch();
  }, [type, query]);

  const totalPages = Math.ceil(results.length / PAGE_SIZE);
  const paginatedResults = results.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div className="section">
      <div className="container">
        <div className="mb-4 mx-auto" style={{ maxWidth: '620px' }}>
          <SearchBar initialQuery={query} initialType={type} />
        </div>

        {query && (
          <h1 className="font-display fs-3 mb-4">
            Results for <span style={{ color: 'var(--color-saffron-dark)' }}>&ldquo;{query}&rdquo;</span>
            {!loading && <span className="text-muted-brand fs-6 ms-2">({results.length} found)</span>}
          </h1>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        {!query && !loading && (
          <div className="text-center py-5">
            <p className="text-muted-brand fs-5">Start by searching for a recipe above.</p>
          </div>
        )}

        <div className="row g-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div className="col-sm-6 col-lg-3" key={i}><SkeletonCard /></div>
              ))
            : paginatedResults.map((recipe) => (
                <div className="col-sm-6 col-lg-3" key={recipe.id}>
                  <RecipeCard recipe={recipe} />
                </div>
              ))}
        </div>

        {!loading && query && results.length === 0 && (
          <div className="text-center py-5">
            <p className="text-muted-brand fs-5">No recipes found. Try a different search.</p>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default SearchResults;
