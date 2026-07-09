import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  // Builds a compact page list with ellipses for large page counts
  const getPageNumbers = () => {
    const pages = [];
    const delta = 1;
    for (let i = 1; i <= totalPages; i += 1) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }
    return pages;
  };

  return (
    <nav aria-label="Recipe results pages" className="d-flex justify-content-center mt-4">
      <ul className="d-flex list-unstyled gap-2 align-items-center">
        <li>
          <button
            type="button"
            className="btn-outline-brand d-flex align-items-center justify-content-center"
            style={{ width: 40, height: 40, padding: 0 }}
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
          >
            <FiChevronLeft />
          </button>
        </li>
        {getPageNumbers().map((page, idx) =>
          page === '...' ? (
            <li key={`ellipsis-${idx}`} className="px-2 text-muted-brand">
              …
            </li>
          ) : (
            <li key={page}>
              <button
                type="button"
                onClick={() => onPageChange(page)}
                className="d-flex align-items-center justify-content-center rounded-circle fw-semibold"
                style={{
                  width: 40,
                  height: 40,
                  border: 'none',
                  background: page === currentPage ? 'var(--accent-primary)' : 'transparent',
                  color: page === currentPage ? 'var(--color-ink)' : 'var(--text-primary)',
                }}
                aria-current={page === currentPage ? 'page' : undefined}
              >
                {page}
              </button>
            </li>
          )
        )}
        <li>
          <button
            type="button"
            className="btn-outline-brand d-flex align-items-center justify-content-center"
            style={{ width: 40, height: 40, padding: 0 }}
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
          >
            <FiChevronRight />
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
