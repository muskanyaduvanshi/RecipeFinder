import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="section text-center" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <h1 className="font-display" style={{ fontSize: '7rem', color: 'var(--color-saffron)', lineHeight: 1 }}>
          404
        </h1>
        <h2 className="font-display fs-3 mb-3">This recipe wandered off the menu</h2>
        <p className="text-muted-brand mb-4">The page you&apos;re looking for doesn&apos;t exist or may have been moved.</p>
        <Link to="/" className="btn-brand d-inline-flex align-items-center gap-2">
          <FiHome /> Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
