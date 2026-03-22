const ProductCard = ({ product }) => {
  const discountPrice =
    product.discountPercent > 0
      ? (product.price * (100 - product.discountPercent)) / 100
      : product.price;

  return (
    <div className="product-card">
      <div className="product-card__image">
        <img src={product.imageUrl} alt={product.name} loading="lazy" />
        {product.discountPercent ? (
          <span className="pill pill--sale">{product.discountPercent}% OFF</span>
        ) : null}
      </div>
      <div className="product-card__body">
        <p className="eyebrow">{product.isNewArrival ? 'New Arrival' : 'Featured'}</p>
        <h3>{product.name}</h3>
        <div className="price-row">
          <span className="price">${discountPrice.toFixed(2)}</span>
          {product.discountPercent ? <span className="strikethrough">${product.price.toFixed(2)}</span> : null}
        </div>
        <a className="btn ghost" href={product.ctaHref || '#'}>
          {product.ctaLabel || 'Add to Cart'}
        </a>
      </div>
    </div>
  );
};

export const ProductGrid = ({ products = [] }) => {
  if (!products.length) return null;
  return (
    <section className="products">
      {products.map((p) => (
        <ProductCard key={p._id || p.name} product={p} />
      ))}
    </section>
  );
};
