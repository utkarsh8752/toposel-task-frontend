import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { AdminCard } from '../components/AdminCard';
import { useAuthContext } from '../App';

const blankHero = { title: '', subtitle: '', ctaLabel: '', ctaHref: '', backgroundImage: '' };
const blankAnnouncement = { text: '', link: '', isActive: true };
const blankIcon = { label: '', iconUrl: '' };
const blankProduct = {
  name: '',
  imageUrl: '',
  price: 0,
  discountPercent: 0,
  ctaLabel: 'Add to Cart',
  ctaHref: '#',
  isNewArrival: true,
};

const AdminPage = () => {
  const { logout } = useAuthContext();
  const navigate = useNavigate();
  const [hero, setHero] = useState(blankHero);
  const [announcement, setAnnouncement] = useState(blankAnnouncement);
  const [icons, setIcons] = useState([blankIcon]);
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState(blankProduct);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [cRes, pRes] = await Promise.all([
          api.get('/api/content/public'),
          api.get('/api/products'),
        ]);
        setHero(cRes.data.hero || blankHero);
        setAnnouncement(cRes.data.announcement || blankAnnouncement);
        setIcons(cRes.data.icons?.length ? cRes.data.icons : [blankIcon]);
        setProducts(pRes.data || []);
      } catch (err) {
        setMessage('Failed to load admin data. Check auth or API server.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const notify = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  const saveHero = async () => {
    await api.put('/api/content/hero', hero);
    notify('Hero saved');
  };

  const saveAnnouncement = async () => {
    await api.put('/api/content/announcement', announcement);
    notify('Announcement saved');
  };

  const saveIcons = async () => {
    await api.put('/api/content/icons', icons);
    notify('Icons saved');
  };

  const createProduct = async () => {
    const { data } = await api.post('/api/products', newProduct);
    setProducts([data, ...products]);
    setNewProduct(blankProduct);
    notify('Product added');
  };

  const updateProduct = async (id, payload) => {
    const { data } = await api.put(`/api/products/${id}`, payload);
    setProducts((prev) => prev.map((p) => (p._id === id ? data : p)));
    notify('Product updated');
  };

  const deleteProduct = async (id) => {
    await api.delete(`/api/products/${id}`);
    setProducts((prev) => prev.filter((p) => p._id !== id));
    notify('Product deleted');
  };

  if (loading) return <div className="page"><div className="skeleton">Loading admin…</div></div>;

  return (
    <div className="page admin">
      <header className="top-nav">
        <div className="logo">toposel</div>
        <div className="nav-actions">
          <button className="link" onClick={() => { logout(); navigate('/'); }}>
            Logout
          </button>
        </div>
      </header>

      {message ? <div className="toast">{message}</div> : null}

      <div className="admin-grid">
        <AdminCard title="Announcement Bar">
          <label>
            Text
            <input
              value={announcement.text}
              onChange={(e) => setAnnouncement({ ...announcement, text: e.target.value })}
            />
          </label>
          <label>
            Link
            <input
              value={announcement.link}
              onChange={(e) => setAnnouncement({ ...announcement, link: e.target.value })}
            />
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={announcement.isActive}
              onChange={(e) => setAnnouncement({ ...announcement, isActive: e.target.checked })}
            />
            Active
          </label>
          <button className="btn" onClick={saveAnnouncement}>Save Announcement</button>
        </AdminCard>

        <AdminCard title="Hero Section">
          <label>
            Title
            <input value={hero.title} onChange={(e) => setHero({ ...hero, title: e.target.value })} />
          </label>
          <label>
            Subtitle
            <input
              value={hero.subtitle}
              onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
            />
          </label>
          <div className="grid-2">
            <label>
              CTA Label
              <input
                value={hero.ctaLabel}
                onChange={(e) => setHero({ ...hero, ctaLabel: e.target.value })}
              />
            </label>
            <label>
              CTA Link
              <input
                value={hero.ctaHref}
                onChange={(e) => setHero({ ...hero, ctaHref: e.target.value })}
              />
            </label>
          </div>
          <label>
            Background Image URL
            <input
              value={hero.backgroundImage}
              onChange={(e) => setHero({ ...hero, backgroundImage: e.target.value })}
            />
          </label>
          <button className="btn" onClick={saveHero}>Save Hero</button>
        </AdminCard>

        <AdminCard
          title="Icons"
          actions={
            <button className="btn ghost" onClick={() => setIcons([...icons, blankIcon])}>
              Add Icon
            </button>
          }
        >
          {icons.map((icon, idx) => (
            <div key={idx} className="grid-2 tight">
              <label>
                Label
                <input
                  value={icon.label}
                  onChange={(e) =>
                    setIcons(icons.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item)))
                  }
                />
              </label>
              <label>
                Icon URL
                <input
                  value={icon.iconUrl}
                  onChange={(e) =>
                    setIcons(icons.map((item, i) => (i === idx ? { ...item, iconUrl: e.target.value } : item)))
                  }
                />
              </label>
            </div>
          ))}
          <button className="btn" onClick={saveIcons}>Save Icons</button>
        </AdminCard>

        <AdminCard title="Add Product">
          <label>
            Name
            <input value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
          </label>
          <label>
            Image URL
            <input
              value={newProduct.imageUrl}
              onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
            />
          </label>
          <div className="grid-2 tight">
            <label>
              Price
              <input
                type="number"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
              />
            </label>
            <label>
              Discount %
              <input
                type="number"
                value={newProduct.discountPercent}
                onChange={(e) => setNewProduct({ ...newProduct, discountPercent: Number(e.target.value) })}
              />
            </label>
          </div>
          <div className="grid-2 tight">
            <label>
              CTA Label
              <input
                value={newProduct.ctaLabel}
                onChange={(e) => setNewProduct({ ...newProduct, ctaLabel: e.target.value })}
              />
            </label>
            <label>
              CTA Link
              <input
                value={newProduct.ctaHref}
                onChange={(e) => setNewProduct({ ...newProduct, ctaHref: e.target.value })}
              />
            </label>
          </div>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={newProduct.isNewArrival}
              onChange={(e) => setNewProduct({ ...newProduct, isNewArrival: e.target.checked })}
            />
            Mark as new arrival
          </label>
          <button className="btn" onClick={createProduct}>Add Product</button>
        </AdminCard>
      </div>

      <AdminCard title="Products">
        <div className="product-list">
          {products.map((p) => (
            <div key={p._id} className="product-row">
              <input
                value={p.name}
                onChange={(e) => setProducts((prev) => prev.map((item) => (item._id === p._id ? { ...item, name: e.target.value } : item)))}
              />
              <input
                value={p.imageUrl}
                onChange={(e) =>
                  setProducts((prev) =>
                    prev.map((item) => (item._id === p._id ? { ...item, imageUrl: e.target.value } : item))
                  )
                }
              />
              <input
                type="number"
                value={p.price}
                onChange={(e) =>
                  setProducts((prev) =>
                    prev.map((item) => (item._id === p._id ? { ...item, price: Number(e.target.value) } : item))
                  )
                }
              />
              <input
                type="number"
                value={p.discountPercent}
                onChange={(e) =>
                  setProducts((prev) =>
                    prev.map((item) =>
                      item._id === p._id ? { ...item, discountPercent: Number(e.target.value) } : item
                    )
                  )
                }
              />
              <button className="btn ghost" onClick={() => updateProduct(p._id, p)}>
                Save
              </button>
              <button className="btn danger" onClick={() => deleteProduct(p._id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
};

export default AdminPage;
