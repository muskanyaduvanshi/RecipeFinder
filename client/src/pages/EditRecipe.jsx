import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import RecipeForm from '../components/RecipeForm';
import Loader from '../components/Loader';
import { getRecipeById, updateRecipe } from '../services/recipeService';

const EditRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const { data } = await getRecipeById(id);
        setInitialValues({
          title: data.title,
          description: data.description,
          category: data.category,
          cuisine: data.cuisine,
          cookingTime: data.cookingTime,
          difficulty: data.difficulty,
          youtubeUrl: data.youtubeUrl || '',
          ingredients: data.ingredients.map((ing) => ({ name: ing.name, quantity: ing.quantity })),
          instructions: data.instructions.map((step) => ({ stepNumber: step.stepNumber, text: step.text })),
          imageFile: null,
          existingImageUrl: data.image?.url,
        });
      } catch (err) {
        setError(err.message);
      }
    };
    loadRecipe();
  }, [id]);

  const handleSubmit = async (form) => {
    try {
      await updateRecipe(id, form);
      toast.success('Recipe updated successfully');
      navigate(`/recipe/custom/${id}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (error) {
    return <div className="container section text-center text-danger">{error}</div>;
  }

  if (!initialValues) return <Loader label="Loading recipe..." />;

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '900px' }}>
        <h1 className="font-display fs-2 mb-1">Edit Recipe</h1>
        <p className="text-muted-brand mb-4">Update your recipe details below.</p>
        <RecipeForm initialValues={initialValues} onSubmit={handleSubmit} submitLabel="Save Changes" />
      </div>
    </div>
  );
};

export default EditRecipe;
