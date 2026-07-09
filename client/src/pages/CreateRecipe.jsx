import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import RecipeForm from '../components/RecipeForm';
import { createRecipe } from '../services/recipeService';

const EMPTY_RECIPE = {
  title: '',
  description: '',
  category: '',
  cuisine: '',
  cookingTime: '',
  difficulty: '',
  youtubeUrl: '',
  ingredients: [{ name: '', quantity: '' }],
  instructions: [{ stepNumber: 1, text: '' }],
  imageFile: null,
};

const CreateRecipe = () => {
  const navigate = useNavigate();

  const handleSubmit = async (form) => {
    try {
      const { data } = await createRecipe(form);
      toast.success('Recipe created successfully');
      navigate(`/recipe/custom/${data._id}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '900px' }}>
        <h1 className="font-display fs-2 mb-1">Create a Recipe</h1>
        <p className="text-muted-brand mb-4">Share your dish with the RecipeFinder community.</p>
        <RecipeForm initialValues={EMPTY_RECIPE} onSubmit={handleSubmit} submitLabel="Publish Recipe" />
      </div>
    </div>
  );
};

export default CreateRecipe;
