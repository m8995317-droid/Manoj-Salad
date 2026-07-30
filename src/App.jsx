import { useMemo, useState } from 'react';

const products = [
  {
    id: 1,
    title: 'Sunrise Fruit Salad',
    price: 8.9,
    description: 'Sweet mango, kiwi, berries, and citrus with a light mint finish.',
    badge: 'Vitamin Boost',
  },
  {
    id: 2,
    title: 'Garden Crunch Salad',
    price: 7.5,
    description: 'Crisp cucumber, carrot, spinach, and roasted seeds for a savory bite.',
    badge: 'High Fiber',
  },
  {
    id: 3,
    title: 'Green Glow Bowl',
    price: 9.2,
    description: 'Avocado, green apple, herbs, and a zesty lemon dressing.',
    badge: 'Protein Packed',
  },
];

const highlights = [
  'Fresh ingredients sourced every morning',
  'Rich in vitamins, minerals, and natural energy',
  'Perfect for lunch, gym days, and wellness routines',
];

function formatCurrency(value) {
  return `$${value.toFixed(2)}`;
}

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(true);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const itemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setShowCart(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="nav-bar">
          <div className="brand">🥗 Nutri Salad Co.</div>
          <button type="button" className="nav-link cart-toggle-btn" onClick={() => setShowCart((prev) => !prev)}>
            Cart ({itemCount})
          </button>
        </nav>

        <div className="hero-content">
          <div>
            <p className="eyebrow">Healthy, colorful, nourishing</p>
            <h1>Fresh salads made for people who want to feel amazing.</h1>
            <p className="hero-copy">
              Discover vibrant fruit and vegetable salads designed to fuel your day with crisp
              flavor and everyday nutrition.
            </p>
            <div className="hero-actions">
              <a href="#shop" className="btn btn-primary">Browse Salads</a>
              <a href="#benefits" className="btn btn-secondary">Why Choose Us</a>
            </div>
          </div>

          <div className="hero-card">
            <h3>Today's healthy pick</h3>
            <p>Mixed berry fruit bowl with crunchy greens and a zesty dressing.</p>
            <span>100% natural • No preservatives</span>
          </div>
        </div>
      </header>

      <main className="content-grid">
        <section id="shop" className="section">
          <div className="section-title">
            <p className="eyebrow">Signature salads</p>
            <h2>Choose your perfect bowl</h2>
          </div>

          <div className="card-grid">
            {products.map((product) => (
              <article key={product.id} className="product-card">
                <div className="chip">{product.badge}</div>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <div className="card-footer">
                  <strong>{formatCurrency(product.price)}</strong>
                  <button type="button" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className={`cart-panel ${showCart ? 'open' : ''}`}>
          <div className="cart-header">
            <h3>Your order</h3>
            <button type="button" onClick={() => setShowCart(false)}>
              Close
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
              <span>Add a fresh salad to get started.</span>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div>
                    <h4>{item.title}</h4>
                    <p>{formatCurrency(item.price)} each</p>
                  </div>

                  <div className="qty-controls">
                    <button type="button" onClick={() => updateQty(item.id, -1)}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => updateQty(item.id, 1)}>
                      +
                    </button>
                  </div>

                  <div className="item-actions">
                    <strong>{formatCurrency(item.price * item.qty)}</strong>
                    <button type="button" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="cart-summary">
            <div>
              <span>Subtotal</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>
            <button type="button" className="btn btn-primary wide">
              Checkout
            </button>
          </div>
        </aside>
      </main>

      <section id="benefits" className="section benefits-section">
        <div>
          <p className="eyebrow">Why nutrition lovers love us</p>
          <h2>Clean ingredients, bright flavors, and real energy.</h2>
        </div>

        <ul className="benefits-list">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <footer className="footer">
        <p>Freshly prepared for busy people who care about feeling well.</p>
      </footer>
    </div>
  );
}

export default App;
