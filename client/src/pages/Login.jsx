import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMail, FiLock } from 'react-icons/fi';
import useAuth from '../hooks/useAuth';
import { validateLoginForm } from '../utils/validators';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setServerError('');
    setSubmitting(true);
    try {
      await login(formData);
      navigate(redirectTo, { replace: true });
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
          <h1 className="font-display fs-2 mb-1 text-center">Welcome back</h1>
          <p className="text-muted-brand text-center mb-4">Log in to save favorites and share recipes.</p>

          {serverError && (
            <div className="alert alert-danger py-2 small" role="alert">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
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

            <div className="mb-4">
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
                  placeholder="••••••••"
                />
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>
            </div>

            <button type="submit" className="btn-brand w-100" disabled={submitting}>
              {submitting ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <p className="text-center text-muted-brand mt-4 mb-0 small">
            Don&apos;t have an account? <Link to="/register" className="fw-semibold">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
