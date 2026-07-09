import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

const Modal = ({ isOpen, onClose, title, children, footer }) => {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{ background: 'rgba(20, 24, 21, 0.55)', zIndex: 1050 }}
      onClick={onClose}
      role="presentation"
    >
      <div
        className="card-surface glass w-100 fade-in"
        style={{ maxWidth: '480px' }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="d-flex align-items-center justify-content-between p-3 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
          <h2 id="modal-title" className="fs-5 font-display mb-0">
            {title}
          </h2>
          <button
            type="button"
            className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: 32, height: 32 }}
            onClick={onClose}
            aria-label="Close modal"
          >
            <FiX />
          </button>
        </div>
        <div className="p-3">{children}</div>
        {footer && (
          <div className="d-flex justify-content-end gap-2 p-3 border-top" style={{ borderColor: 'var(--border-color)' }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
