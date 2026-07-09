import SearchBar from './SearchBar';

const Hero = () => {
  return (
    <section className="position-relative overflow-hidden" style={{ paddingTop: '5rem', paddingBottom: '6rem' }}>
      {/* Ambient organic gradient blobs — the page's signature element */}
      <div
        className="position-absolute"
        style={{
          top: '-120px',
          right: '-100px',
          width: '420px',
          height: '420px',
          borderRadius: '48% 52% 60% 40% / 40% 45% 55% 60%',
          background: 'radial-gradient(circle at 30% 30%, var(--color-saffron), transparent 70%)',
          opacity: 0.35,
          filter: 'blur(10px)',
          zIndex: 0,
        }}
        aria-hidden="true"
      />
      <div
        className="position-absolute"
        style={{
          bottom: '-140px',
          left: '-120px',
          width: '380px',
          height: '380px',
          borderRadius: '60% 40% 45% 55% / 55% 45% 60% 40%',
          background: 'radial-gradient(circle at 60% 60%, var(--color-herb), transparent 70%)',
          opacity: 0.25,
          filter: 'blur(10px)',
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <span className="badge-brand mb-3 d-inline-block">A world of recipes, one search away</span>
            <h1 className="font-display fw-bold display-4 mb-3" style={{ color: 'var(--text-primary)' }}>
              Find what to cook, <em>before</em> you open the fridge.
            </h1>
            <p className="fs-5 text-muted-brand mb-4">
              Search thousands of recipes by name, category, cuisine, or the ingredients
              already sitting in your kitchen — or share your own.
            </p>
            <div className="mx-auto" style={{ maxWidth: '620px' }}>
              <SearchBar large />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
