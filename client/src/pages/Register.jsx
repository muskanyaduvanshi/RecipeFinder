import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';
import useAuth from '../hooks/useAuth';
import { validateRegisterForm } from '../utils/validators';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateRegisterForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setServerError('');
    setSubmitting(true);
    try {
      const { confirmPassword, ...payload } = formData;
      await register(payload);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '440px' }}>
        <div className="card-surface glass p-4 p-md-5 fade-in">
          <h1 className="font-display fs-2 mb-1 text-center">Create your account</h1>
          <p className="text-muted-brand text-center mb-4">Join RecipeFinder to save and share recipes.</p>

          {serverError && (
            <div className="alert alert-danger py-2 small" role="alert">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="name" className="form-label fw-semibold small">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><FiUser /></span>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={`form-control border-start-0 ${errors.name ? 'is-invalid' : ''}`}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold small">Email</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><FiMail /></span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-control border-start-0 ${errors.email ? 'is-invalid' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-semibold small">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><FiLock /></span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className={`form-control border-start-0 ${errors.password ? 'is-invalid' : ''}`}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                />
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="confirmPassword" className="form-label fw-semibold small">Confirm Password</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><FiLock /></span>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  className={`form-control border-start-0 ${errors.confirmPassword ? 'is-invalid' : ''}`}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                />
                {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
              </div>
            </div>

            <button type="submit" className="btn-brand w-100" disabled={submitting}>
              {submitting ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>

          <p className="text-center text-muted-brand mt-4 mb-0 small">
            Already have an account? <Link to="/login" className="fw-semibold">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
