import { Link } from 'react-router-dom';

// category: { strCategory, strCategoryThumb, strCategoryDescription }
const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/search?category=${encodeURIComponent(category.strCategory)}`}
      className="d-block position-relative rounded-4 overflow-hidden hover-lift"
      style={{ height: '160px' }}
    >
      <img
        src={category.strCategoryThumb}
        alt={category.strCategory}
        loading="lazy"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div
        className="position-absolute bottom-0 start-0 w-100 p-3"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)',
        }}
      >
        <span className="text-white fw-semibold font-display fs-5">
          {category.strCategory}
        </span>
      </div>
    </Link>
  );
};

export default CategoryCard;
