import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiSun, FiMoon, FiMenu, FiX, FiUser, FiHeart, FiGrid } from 'react-icons/fi';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `nav-link px-3 fw-semibold ${isActive ? '' : 'text-muted-brand'}`;

  return (
    <header className="glass sticky-top" style={{ zIndex: 1000, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
      <nav className="container d-flex align-items-center justify-content-between py-3">
        <Link to="/" className="font-display fw-bold fs-4 text-decoration-none" style={{ color: 'var(--text-primary)' }} onClick={closeMenu}>
          Recipe<span style={{ color: 'var(--color-saffron)' }}>Finder</span>
        </Link>

        {/* Desktop nav */}
        <div className="d-none d-lg-flex align-items-center">
          <NavLink to="/" end className={navLinkClass} style={{ color: 'var(--text-primary)' }}>
            Home
          </NavLink>
          <NavLink to="/search" className={navLinkClass} style={{ color: 'var(--text-primary)' }}>
            Search
          </NavLink>
          <NavLink to="/about" className={navLinkClass} style={{ color: 'var(--text-primary)' }}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass} style={{ color: 'var(--text-primary)' }}>
            Contact
          </NavLink>
        </div>

        <div className="d-none d-lg-flex align-items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: 38, height: 38 }}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>

          {isAuthenticated ? (
            <div className="dropdown">
              <button
                className="btn d-flex align-items-center gap-2 rounded-pill"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{ border: '1.5px solid var(--border-color)' }}
              >
                <img
                  src={user?.avatar?.url}
                  alt={user?.name}
                  width={28}
                  height={28}
                  className="rounded-circle"
                  style={{ objectFit: 'cover' }}
                />
                <span className="fw-semibold small" style={{ color: 'var(--text-primary)' }}>{user?.name?.split(' ')[0]}</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow">
                <li>
                  <Link className="dropdown-item d-flex align-items-center gap-2" to="/dashboard">
                    <FiGrid /> Dashboard
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item d-flex align-items-center gap-2" to="/favorites">
                    <FiHeart /> Favorites
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item d-flex align-items-center gap-2" to="/profile">
                    <FiUser /> Profile
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="d-flex gap-2">
              <Link to="/login" className="btn-outline-brand">Login</Link>
              <Link to="/register" className="btn-brand">Sign Up</Link>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="btn d-lg-none"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="d-lg-none glass border-top" style={{ borderColor: 'var(--border-color)' }}>
          <div className="container py-3 d-flex flex-column gap-2">
            <NavLink to="/" end className={navLinkClass} onClick={closeMenu} style={{ color: 'var(--text-primary)' }}>Home</NavLink>
            <NavLink to="/search" className={navLinkClass} onClick={closeMenu} style={{ color: 'var(--text-primary)' }}>Search</NavLink>
            <NavLink to="/about" className={navLinkClass} onClick={closeMenu} style={{ color: 'var(--text-primary)' }}>About</NavLink>
            <NavLink to="/contact" className={navLinkClass} onClick={closeMenu} style={{ color: 'var(--text-primary)' }}>Contact</NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/dashboard" className={navLinkClass} onClick={closeMenu} style={{ color: 'var(--text-primary)' }}>Dashboard</NavLink>
                <NavLink to="/favorites" className={navLinkClass} onClick={closeMenu} style={{ color: 'var(--text-primary)' }}>Favorites</NavLink>
                <NavLink to="/profile" className={navLinkClass} onClick={closeMenu} style={{ color: 'var(--text-primary)' }}>Profile</NavLink>
                <button className="btn-outline-brand mt-2" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <div className="d-flex gap-2 mt-2">
                <Link to="/login" className="btn-outline-brand flex-fill text-center" onClick={closeMenu}>Login</Link>
                <Link to="/register" className="btn-brand flex-fill text-center" onClick={closeMenu}>Sign Up</Link>
              </div>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              className="btn-outline-brand mt-2 d-flex align-items-center justify-content-center gap-2"
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />} Toggle theme
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
