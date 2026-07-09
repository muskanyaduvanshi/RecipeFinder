import { useState } from 'react';
import { FiPlus, FiTrash2, FiUpload } from 'react-icons/fi';
import { validateRecipeForm } from '../utils/validators';

const CATEGORIES = ['Breakfast', 'Starter', 'Main Course', 'Dessert', 'Side', 'Beverage', 'Snack'];
const CUISINES = ['Indian', 'Italian', 'Mexican', 'Chinese', 'American', 'French', 'Thai', 'Mediterranean', 'Other'];

// initialValues shape matches what createRecipe/updateRecipe service expects
const RecipeForm = ({ initialValues, onSubmit, submitLabel = 'Save Recipe' }) => {
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(initialValues.existingImageUrl || '');
  const [submitting, setSubmitting] = useState(false);

  const handleField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    handleField('imageFile', file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleIngredientChange = (index, field, value) => {
    const updated = [...form.ingredients];
    updated[index] = { ...updated[index], [field]: value };
    handleField('ingredients', updated);
  };

  const addIngredient = () => handleField('ingredients', [...form.ingredients, { name: '', quantity: '' }]);
  const removeIngredient = (index) => handleField('ingredients', form.ingredients.filter((_, i) => i !== index));

  const handleStepChange = (index, value) => {
    const updated = [...form.instructions];
    updated[index] = { stepNumber: index + 1, text: value };
    handleField('instructions', updated);
  };
  const addStep = () =>
    handleField('instructions', [...form.instructions, { stepNumber: form.instructions.length + 1, text: '' }]);
  const removeStep = (index) =>
    handleField(
      'instructions',
      form.instructions.filter((_, i) => i !== index).map((step, i) => ({ stepNumber: i + 1, text: step.text }))
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateRecipeForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit(form);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card-surface glass p-4 p-md-5">
      <div className="row g-4">
        <div className="col-md-5">
          <label className="form-label fw-semibold small">Recipe Image</label>
          <div
            className="rounded-4 d-flex align-items-center justify-content-center overflow-hidden mb-2"
            style={{ height: '220px', background: 'var(--bg-elevated)', border: '1.5px dashed var(--border-color)' }}
          >
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <FiUpload size={32} className="text-muted-brand" />
            )}
          </div>
          <input type="file" accept="image/*" className="form-control" onChange={handleImageChange} />
        </div>

        <div className="col-md-7">
          <div className="mb-3">
            <label htmlFor="title" className="form-label fw-semibold small">Title</label>
            <input
              id="title"
              type="text"
              className={`form-control ${errors.title ? 'is-invalid' : ''}`}
              value={form.title}
              onChange={(e) => handleField('title', e.target.value)}
            />
            {errors.title && <div className="invalid-feedback">{errors.title}</div>}
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label fw-semibold small">Description</label>
            <textarea
              id="description"
              rows={3}
              className={`form-control ${errors.description ? 'is-invalid' : ''}`}
              value={form.description}
              onChange={(e) => handleField('description', e.target.value)}
            />
            {errors.description && <div className="invalid-feedback">{errors.description}</div>}
          </div>

          <div className="row g-3">
            <div className="col-6">
              <label htmlFor="category" className="form-label fw-semibold small">Category</label>
              <select
                id="category"
                className={`form-select ${errors.category ? 'is-invalid' : ''}`}
                value={form.category}
                onChange={(e) => handleField('category', e.target.value)}
              >
                <option value="">Select...</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="col-6">
              <label htmlFor="cuisine" className="form-label fw-semibold small">Cuisine</label>
              <select
                id="cuisine"
                className={`form-select ${errors.cuisine ? 'is-invalid' : ''}`}
                value={form.cuisine}
                onChange={(e) => handleField('cuisine', e.target.value)}
              >
                <option value="">Select...</option>
                {CUISINES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="col-6">
              <label htmlFor="cookingTime" className="form-label fw-semibold small">Cooking Time (min)</label>
              <input
                id="cookingTime"
                type="number"
                min="1"
                className={`form-control ${errors.cookingTime ? 'is-invalid' : ''}`}
                value={form.cookingTime}
                onChange={(e) => handleField('cookingTime', e.target.value)}
              />
            </div>
            <div className="col-6">
              <label htmlFor="difficulty" className="form-label fw-semibold small">Difficulty</label>
              <select
                id="difficulty"
                className={`form-select ${errors.difficulty ? 'is-invalid' : ''}`}
                value={form.difficulty}
                onChange={(e) => handleField('difficulty', e.target.value)}
              >
                <option value="">Select...</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="col-12">
              <label htmlFor="youtubeUrl" className="form-label fw-semibold small">YouTube Video URL (optional)</label>
              <input
                id="youtubeUrl"
                type="text"
                className={`form-control ${errors.youtubeUrl ? 'is-invalid' : ''}`}
                placeholder="https://www.youtube.com/watch?v=..."
                value={form.youtubeUrl}
                onChange={(e) => handleField('youtubeUrl', e.target.value)}
              />
              {errors.youtubeUrl && <div className="invalid-feedback">{errors.youtubeUrl}</div>}
            </div>
          </div>
        </div>
      </div>

      <hr className="my-4" style={{ borderColor: 'var(--border-color)' }} />

      <div className="mb-4">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <label className="form-label fw-semibold mb-0">Ingredients</label>
          <button type="button" className="btn btn-sm btn-outline-brand d-flex align-items-center gap-1" onClick={addIngredient}>
            <FiPlus size={14} /> Add
          </button>
        </div>
        {errors.ingredients && <div className="text-danger small mb-2">{errors.ingredients}</div>}
        {form.ingredients.map((ing, i) => (
          <div className="d-flex gap-2 mb-2" key={i}>
            <input
              type="text"
              className="form-control"
              placeholder="Ingredient name"
              value={ing.name}
              onChange={(e) => handleIngredientChange(i, 'name', e.target.value)}
            />
            <input
              type="text"
              className="form-control"
              style={{ maxWidth: '160px' }}
              placeholder="Quantity"
              value={ing.quantity}
              onChange={(e) => handleIngredientChange(i, 'quantity', e.target.value)}
            />
            <button type="button" className="btn btn-sm text-danger" onClick={() => removeIngredient(i)} aria-label="Remove ingredient">
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <label className="form-label fw-semibold mb-0">Instructions</label>
          <button type="button" className="btn btn-sm btn-outline-brand d-flex align-items-center gap-1" onClick={addStep}>
            <FiPlus size={14} /> Add Step
          </button>
        </div>
        {errors.instructions && <div className="text-danger small mb-2">{errors.instructions}</div>}
        {form.instructions.map((step, i) => (
          <div className="d-flex gap-2 mb-2 align-items-start" key={i}>
            <span className="fw-bold pt-2" style={{ color: 'var(--color-saffron-dark)' }}>{i + 1}.</span>
            <textarea
              rows={2}
              className="form-control"
              placeholder={`Step ${i + 1}`}
              value={step.text}
              onChange={(e) => handleStepChange(i, e.target.value)}
            />
            <button type="button" className="btn btn-sm text-danger" onClick={() => removeStep(i)} aria-label="Remove step">
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>

      <button type="submit" className="btn-brand" disabled={submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
};

export default RecipeForm;
