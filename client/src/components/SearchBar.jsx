import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

const SEARCH_TYPES = [
  { value: 'name', label: 'Name' },
  { value: 'category', label: 'Category' },
  { value: 'ingredient', label: 'Ingredient' },
  { value: 'cuisine', label: 'Cuisine' },
];

const SearchBar = ({ initialQuery = '', initialType = 'name', large = false }) => {
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState(initialType);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?${type}=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`glass rounded-pill d-flex align-items-center gap-2 p-2 ${large ? 'shadow-lg' : ''}`}
      role="search"
    >
      <select
        className="form-select border-0 w-auto fw-semibold"
        value={type}
        onChange={(e) => setType(e.target.value)}
        aria-label="Search type"
        style={{ color: 'var(--text-primary)', background: 'transparent' }}
      >
        {SEARCH_TYPES.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
      <input
        type="text"
        className="form-control border-0 flex-grow-1"
        placeholder={`Search recipes by ${type}...`}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search recipes"
        style={{ background: 'transparent' }}
      />
      <button type="submit" className="btn-brand d-flex align-items-center gap-2">
        <FiSearch /> <span className="d-none d-sm-inline">Search</span>
      </button>
    </form>
  );
};

export default SearchBar;
