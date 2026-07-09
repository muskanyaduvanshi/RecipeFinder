import { FiGlobe, FiHeart, FiUsers } from 'react-icons/fi';

const About = () => {
  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '860px' }}>
        <span className="badge-brand mb-2 d-inline-block">Our Story</span>
        <h1 className="font-display fs-1 mb-4">About RecipeFinder</h1>
        <p className="fs-5 text-muted-brand mb-4">
          RecipeFinder started as a simple idea: cooking should feel like discovery, not
          a chore. We built a place where you can search thousands of recipes from around
          the world, save the ones you love, and contribute your own to a growing community
          table.
        </p>
        <p className="text-muted-brand mb-5">
          Public recipe data is powered by TheMealDB, while every recipe you create is
          stored securely and stays yours to edit or remove at any time.
        </p>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card-surface p-4 h-100">
              <FiGlobe size={28} style={{ color: 'var(--color-saffron)' }} className="mb-3" />
              <h3 className="fs-6 fw-semibold mb-2">Global Recipes</h3>
              <p className="text-muted-brand small mb-0">Explore cuisines from over a dozen countries, filterable by ingredient or category.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card-surface p-4 h-100">
              <FiHeart size={28} style={{ color: 'var(--color-tomato)' }} className="mb-3" />
              <h3 className="fs-6 fw-semibold mb-2">Save Favorites</h3>
              <p className="text-muted-brand small mb-0">Keep a personal collection of recipes you want to cook again.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card-surface p-4 h-100">
              <FiUsers size={28} style={{ color: 'var(--color-herb)' }} className="mb-3" />
              <h3 className="fs-6 fw-semibold mb-2">Community Driven</h3>
              <p className="text-muted-brand small mb-0">Add your own recipes and share your cooking with everyone else.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
