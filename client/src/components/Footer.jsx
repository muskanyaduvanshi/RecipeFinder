import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiYoutube, FiGithub } from 'react-icons/fi';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="pt-5 pb-4 mt-5" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            <Link to="/" className="font-display fw-bold fs-4 text-decoration-none" style={{ color: 'var(--text-primary)' }}>
              Recipe<span style={{ color: 'var(--color-saffron)' }}>Finder</span>
            </Link>
            <p className="text-muted-brand mt-2 mb-0 small">
              Discover, cook, and save recipes from every corner of the world —
              then add your own to the table.
            </p>
          </div>

          <div className="col-6 col-md-2">
            <h4 className="fs-6 fw-semibold mb-3">Explore</h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/" className="text-muted-brand">Home</Link></li>
              <li><Link to="/search" className="text-muted-brand">Search</Link></li>
              <li><Link to="/favorites" className="text-muted-brand">Favorites</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <h4 className="fs-6 fw-semibold mb-3">Company</h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/about" className="text-muted-brand">About</Link></li>
              <li><Link to="/contact" className="text-muted-brand">Contact</Link></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h4 className="fs-6 fw-semibold mb-3">Stay connected</h4>
            <div className="d-flex gap-3 fs-5">
              <a href="#" className="text-muted-brand" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" className="text-muted-brand" aria-label="Twitter"><FiTwitter /></a>
              <a href="#" className="text-muted-brand" aria-label="YouTube"><FiYoutube /></a>
              <a href="#" className="text-muted-brand" aria-label="GitHub"><FiGithub /></a>
            </div>
          </div>
        </div>

        <hr className="my-4" style={{ borderColor: 'var(--border-color)' }} />
        <p className="text-center text-muted-brand small mb-0">
          &copy; {year} RecipeFinder. Built with the MERN stack. Recipe data courtesy of TheMealDB.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
