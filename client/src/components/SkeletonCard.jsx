const SkeletonCard = () => {
  return (
    <div className="card-surface h-100">
      <div className="skeleton" style={{ height: '190px' }} />
      <div className="p-3">
        <div className="skeleton mb-2" style={{ height: '18px', width: '80%' }} />
        <div className="skeleton mb-2" style={{ height: '14px', width: '50%' }} />
        <div className="skeleton" style={{ height: '14px', width: '35%' }} />
      </div>
    </div>
  );
};

export default SkeletonCard;
