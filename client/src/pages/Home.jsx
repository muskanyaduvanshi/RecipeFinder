import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Hero from '../components/Hero';
import RecipeCard from '../components/RecipeCard';
import CategoryCard from '../components/CategoryCard';
import SkeletonCard from '../components/SkeletonCard';
import { getCategories, searchMealsByName } from '../services/mealDbService';
import { normalizeMealDbRecipe } from '../utils/helpers';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      setLoading(true);
      try {
        const [categoriesData, chickenMeals, pastaMeals] = await Promise.all([
          getCategories(),
          searchMealsByName('chicken'),
          searchMealsByName('pasta'),
        ]);
        setCategories(categoriesData.slice(0, 8));
        setFeatured(chickenMeals.slice(0, 4).map(normalizeMealDbRecipe));
        setLatest(pastaMeals.slice(0, 4).map(normalizeMealDbRecipe));
      } catch (err) {
        console.error('Failed to load home page data:', err.message);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  return (
    <div>
      <Hero />

      {/* Popular Categories */}
      <section className="section">
        <div className="container">
          <div className="d-flex align-items-end justify-content-between mb-4">
            <div>
              <span className="badge-brand mb-2 d-inline-block">Browse</span>
              <h2 className="font-display fs-2 mb-0">Popular Categories</h2>
            </div>
            <Link to="/search" className="d-none d-md-flex align-items-center gap-1 fw-semibold">
              View all <FiArrowRight />
            </Link>
          </div>
          <div className="row g-3">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => (
                  <div className="col-6 col-md-3" key={i}>
                    <div className="skeleton" style={{ height: '160px' }} />
                  </div>
                ))
              : categories.map((cat) => (
                  <div className="col-6 col-md-3" key={cat.idCategory}>
                    <CategoryCard category={cat} />
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="section" style={{ background: 'var(--bg-surface)' }}>
        <div className="container">
          <span className="badge-brand mb-2 d-inline-block">Featured</span>
          <h2 className="font-display fs-2 mb-4">Featured Recipes</h2>
          <div className="row g-4">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div className="col-sm-6 col-lg-3" key={i}><SkeletonCard /></div>
                ))
              : featured.map((recipe) => (
                  <div className="col-sm-6 col-lg-3" key={recipe.id}>
                    <RecipeCard recipe={recipe} />
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* Latest Recipes */}
      <section className="section">
        <div className="container">
          <span className="badge-brand mb-2 d-inline-block">Fresh</span>
          <h2 className="font-display fs-2 mb-4">Latest Recipes</h2>
          <div className="row g-4">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div className="col-sm-6 col-lg-3" key={i}><SkeletonCard /></div>
                ))
              : latest.map((recipe) => (
                  <div className="col-sm-6 col-lg-3" key={recipe.id}>
                    <RecipeCard recipe={recipe} />
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section">
        <div className="container">
          <div
            className="rounded-4 p-5 text-center position-relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, var(--color-herb), var(--color-herb-dark))' }}
          >
            <h2 className="font-display fs-1 text-white mb-3">Got a recipe worth sharing?</h2>
            <p className="text-white-50 mb-4 fs-5">
              Create an account and add your own recipes to the RecipeFinder community.
            </p>
            <Link to="/register" className="btn-brand d-inline-flex align-items-center gap-2">
              Get Started <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
