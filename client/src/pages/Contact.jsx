import { useState } from 'react';
import { toast } from 'react-toastify';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { isValidEmail } from '../utils/validators';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!isValidEmail(form.email)) newErrors.email = 'Please enter a valid email';
    if (!form.message.trim() || form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // No backend endpoint for contact messages in this project's scope;
    // this simulates submission so the form is fully functional in the UI.
    setSubmitted(true);
    toast.success('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="section">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <span className="badge-brand mb-2 d-inline-block">Get in touch</span>
            <h1 className="font-display fs-1 mb-3">Contact Us</h1>
            <p className="text-muted-brand mb-4">
              Questions, feedback, or a recipe you think we should feature? We&apos;d love to hear from you.
            </p>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-3">
                <FiMail style={{ color: 'var(--color-saffron)' }} /> hello@recipefinder.app
              </div>
              <div className="d-flex align-items-center gap-3">
                <FiPhone style={{ color: 'var(--color-saffron)' }} /> +1 (555) 010-2024
              </div>
              <div className="d-flex align-items-center gap-3">
                <FiMapPin style={{ color: 'var(--color-saffron)' }} /> Remote-first, everywhere
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <form onSubmit={handleSubmit} className="card-surface glass p-4" noValidate>
              <div className="mb-3">
                <label htmlFor="contact-name" className="form-label fw-semibold small">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>
              <div className="mb-3">
                <label htmlFor="contact-email" className="form-label fw-semibold small">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
              <div className="mb-4">
                <label htmlFor="contact-message" className="form-label fw-semibold small">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                  value={form.message}
                  onChange={handleChange}
                />
                {errors.message && <div className="invalid-feedback">{errors.message}</div>}
              </div>
              <button type="submit" className="btn-brand">Send Message</button>
              {submitted && <p className="text-success small mt-3 mb-0">Thanks — your message was sent.</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
