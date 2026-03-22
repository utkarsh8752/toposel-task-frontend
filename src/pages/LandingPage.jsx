import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { AnnouncementBar } from '../components/sections/AnnouncementBar';
import { HeroSection } from '../components/sections/HeroSection';
import { IconGrid } from '../components/sections/IconGrid';
import { ProductGrid } from '../components/sections/ProductGrid';
import { useAuthContext } from '../App';

const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthed } = useAuthContext();
  const [content, setContent] = useState({ announcement: null, hero: null, icons: [] });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [cRes, pRes] = await Promise.all([
          api.get('/api/content/public'),
          api.get('/api/products'),
        ]);
        setContent(cRes.data);
        setProducts(pRes.data);
      } catch (err) {
        setError('Failed to load content. Check API server.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="page">
      <AnnouncementBar
        text={content.announcement?.text}
        link={content.announcement?.link}
        isActive={content.announcement?.isActive}
      />
      <header className="top-nav">
        <button className="icon-btn" aria-label="Menu">☰</button>
        <div className="logo">SHOP.CO</div>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search">🔍</button>
          <button className="icon-btn" aria-label="Cart">🛒</button>
          <button
            className="icon-btn"
            aria-label="Profile / Admin"
            onClick={() => navigate(isAuthed ? '/admin' : '/login')}
          >
            👤
          </button>
        </div>
      </header>

      {loading ? (
        <div className="skeleton">Loading…</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <>
          <HeroSection hero={content.hero} />
          <IconGrid items={content.icons} />
          <div className="promo-banner">
            <img
              src="/image.png"
              alt="Model wearing shirt"
              loading="lazy" 
            />
          </div>
          <div id="products" className="section-heading">
            <div>
              <p className="eyebrow">New Arrival</p>
              <h2>New Collection</h2>
            </div>
            <p className="sub">Comfortable and fashionable clothing for your daily essentials.</p>
          </div>
          <ProductGrid products={products} />
        </>
      )}

      <footer className="footer">
        <div className="logo">toposel</div>
        <div className="footer-links">
          <a href="#">Men</a>
          <a href="#">Women</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
