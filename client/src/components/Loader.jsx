const Loader = ({ label = 'Loading...' }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5" role="status">
      <div className="rf-spinner mb-3" aria-hidden="true" />
      <span className="text-muted-brand small">{label}</span>
    </div>
  );
};

export default Loader;
