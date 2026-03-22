export const HeroSection = ({ hero }) => {
  if (!hero) return null;
  return (
    <section
      className="hero"
      style={{
        backgroundImage: hero.backgroundImage ? `url(${hero.backgroundImage})` : 'none',
      }}
    >
      <div className="hero__content">
        <p className="eyebrow">Toposel Collections</p>
        <h1>{hero.title}</h1>
        <p className="sub">{hero.subtitle}</p>
        <a className="btn" href={hero.ctaHref || '#'}>
          {hero.ctaLabel || 'Shop Now'}
        </a>
      </div>
      <div className="hero__badge">New Arrivals</div>
    </section>
  );
};
