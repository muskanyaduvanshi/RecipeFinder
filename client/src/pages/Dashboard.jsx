import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiClock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import Modal from '../components/Modal';
import useAuth from '../hooks/useAuth';
import { getMyRecipes, deleteRecipe } from '../services/recipeService';
import { getRecentlyViewed } from '../services/userService';
import { formatCookingTime, difficultyVariant } from '../utils/helpers';

const Dashboard = () => {
  const { user } = useAuth();
  const [myRecipes, setMyRecipes] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [recipesRes, recentRes] = await Promise.all([
        getMyRecipes(),
        getRecentlyViewed().catch(() => ({ data: [] })),
      ]);
      setMyRecipes(recipesRes.data);
      setRecentlyViewed(recentRes.data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteRecipe(deleteTarget._id);
      setMyRecipes((prev) => prev.filter((r) => r._id !== deleteTarget._id));
      toast.success('Recipe deleted');
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loader label="Loading your dashboard..." />;

  return (
    <div className="section">
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-between mb-4 gap-3">
          <div>
            <h1 className="font-display fs-2 mb-1">Welcome back, {user?.name?.split(' ')[0]}</h1>
            <p className="text-muted-brand mb-0">Manage the recipes you&apos;ve created.</p>
          </div>
          <Link to="/create-recipe" className="btn-brand d-flex align-items-center gap-2">
            <FiPlus /> Create Recipe
          </Link>
        </div>

        <h2 className="fs-5 font-display mb-3">My Recipes ({myRecipes.length})</h2>
        {myRecipes.length === 0 ? (
          <div className="card-surface p-4 text-center mb-5">
            <p className="text-muted-brand mb-3">You haven&apos;t created any recipes yet.</p>
            <Link to="/create-recipe" className="btn-brand d-inline-flex align-items-center gap-2 mx-auto" style={{ width: 'fit-content' }}>
              <FiPlus /> Create your first recipe
            </Link>
          </div>
        ) : (
          <div className="table-responsive mb-5">
            <table className="table align-middle card-surface p-2">
              <thead>
                <tr className="text-muted-brand small">
                  <th>Recipe</th>
                  <th>Category</th>
                  <th>Time</th>
                  <th>Difficulty</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {myRecipes.map((recipe) => (
                  <tr key={recipe._id}>
                    <td>
                      <Link to={`/recipe/custom/${recipe._id}`} className="d-flex align-items-center gap-3 text-decoration-none">
                        <img
                          src={recipe.image?.url}
                          alt={recipe.title}
                          width={48}
                          height={48}
                          className="rounded-3"
                          style={{ objectFit: 'cover' }}
                        />
                        <span className="fw-semibold" style={{ color: 'var(--text-primary)' }}>{recipe.title}</span>
                      </Link>
                    </td>
                    <td className="small text-muted-brand">{recipe.category}</td>
                    <td className="small text-muted-brand d-flex align-items-center gap-1">
                      <FiClock size={14} /> {formatCookingTime(recipe.cookingTime)}
                    </td>
                    <td>
                      <span className={`badge bg-${difficultyVariant(recipe.difficulty)}-subtle text-${difficultyVariant(recipe.difficulty)}-emphasis border-0`}>
                        {recipe.difficulty}
                      </span>
                    </td>
                    <td className="text-end">
                      <Link to={`/edit-recipe/${recipe._id}`} className="btn btn-sm me-2" aria-label="Edit recipe">
                        <FiEdit2 />
                      </Link>
                      <button
                        type="button"
                        className="btn btn-sm text-danger"
                        onClick={() => setDeleteTarget(recipe)}
                        aria-label="Delete recipe"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {recentlyViewed.length > 0 && (
          <>
            <h2 className="fs-5 font-display mb-3">Recently Viewed</h2>
            <div className="d-flex flex-wrap gap-2">
              {recentlyViewed.map((item) => (
                <Link
                  key={`${item.source}-${item.recipeId}`}
                  to={`/recipe/${item.source}/${item.recipeId}`}
                  className="badge-brand text-decoration-none"
                >
                  View {item.source === 'custom' ? 'my recipe' : 'recipe'} #{String(item.recipeId).slice(-4)}
                </Link>
              ))}
            </div>
          </>
        )}
      </div>

      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete recipe?"
        footer={
          <>
            <button type="button" className="btn-outline-brand" onClick={() => setDeleteTarget(null)}>
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={confirmDelete} disabled={deleting}>
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </>
        }
      >
        <p className="mb-0">
          Are you sure you want to delete <strong>{deleteTarget?.title}</strong>? This cannot be undone.
        </p>
      </Modal>
    </div>
  );
};

export default Dashboard;
