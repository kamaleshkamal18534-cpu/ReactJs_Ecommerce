import { useMemo, useState } from "react";
import { Search, ShoppingBag, Menu, X, Plus, Minus, Trash2, ArrowRight, Heart, Check } from "lucide-react";
import { products } from "./data";

const money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("forma-cart") || "[]"));
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const saveCart = (next) => {
    setCart(next);
    localStorage.setItem("forma-cart", JSON.stringify(next));
  };
  const addToCart = (product) => {
    const found = cart.find((item) => item.id === product.id);
    saveCart(found ? cart.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item) : [...cart, { ...product, qty: 1 }]);
    setNotice(`${product.name} added to your bag`);
    window.setTimeout(() => setNotice(""), 2200);
  };
  const changeQty = (id, delta) => saveCart(cart.map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item).filter((item) => item.qty > 0));
  const removeItem = (id) => saveCart(cart.filter((item) => item.id !== id));
  const filtered = useMemo(() => products.filter((p) =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const categories = ["All", "Clothing", "Footwear", "Accessories", "Tech"];

  return (
    <div className="app">
      <div className="announcement">A LITTLE SOMETHING EXTRA — FREE SHIPPING ON ORDERS OVER ₹2,999</div>
      <header className="header">
        <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        <a className="logo" href="#">forma<span>.</span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a><a href="#shop" onClick={() => { setCategory("Clothing"); setMenuOpen(false); }}>Clothing</a><a href="#shop" onClick={() => { setCategory("Accessories"); setMenuOpen(false); }}>Accessories</a><a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
        </nav>
        <div className="header-actions">
          <label className="search-box"><Search size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" /></label>
          <button className="bag-btn" onClick={() => setCartOpen(true)} aria-label="Open shopping bag"><ShoppingBag size={20}/><span>Bag</span><b>{count}</b></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">THE EVERYDAY EDIT · 2026</p>
            <h1>Good things.<br/><em>Every day.</em></h1>
            <p className="hero-text">Thoughtful essentials for wherever the day takes you. Made to be worn, used and loved on repeat.</p>
            <a className="primary-btn" href="#shop">Explore the collection <ArrowRight size={17}/></a>
            <div className="hero-note"><span className="note-line"></span> CONSIDERED DESIGN. EVERYDAY COMFORT.</div>
          </div>
          <div className="hero-image"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=90" alt="Neutral everyday fashion collection"/><div className="image-caption">THE NEW<br/>EVERYDAY</div></div>
        </section>

        <section className="benefits">
          <div><span>01</span><p>Thoughtful essentials</p></div><div><span>02</span><p>Made for everyday</p></div><div><span>03</span><p>Easy returns, always</p></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading"><div><p className="eyebrow">FIND YOUR NEW FAVORITE</p><h2>The collection<span>.</span></h2></div><p className="result-count">{filtered.length} products</p></div>
          <div className="filters">{categories.map((c) => <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>)}</div>
          <div className="product-grid">
            {filtered.map((p) => <article className="product-card" key={p.id}>
              <div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/>{p.tag && <span className="product-tag">{p.tag}</span>}<button className="quick-add" onClick={() => addToCart(p)}><Plus size={17}/> Quick add</button><button className="heart-btn" aria-label="Save product"><Heart size={17}/></button></div>
              <div className="product-info"><div><h3>{p.name}</h3><p>{p.category} · {p.color}</p></div><div className="price">{money(p.price)}{p.oldPrice && <del>{money(p.oldPrice)}</del>}</div></div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="empty-results">No products found. Try another search.</div>}
        </section>

        <section className="story" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85" alt="Minimal boutique interior"/></div><div className="story-copy"><p className="eyebrow">LESS, BUT BETTER</p><h2>Buy less.<br/><em>Choose well.</em></h2><p>We believe the best things earn their place in your everyday. Forma brings together useful design, easy comfort and timeless style — without the noise.</p><a href="#shop" className="text-link">Get to know the collection <ArrowRight size={16}/></a></div></section>
      </main>

      <footer><a className="logo" href="#">forma<span>.</span></a><p>Everyday essentials, thoughtfully selected.</p><small>© 2026 Forma Store · Demo e-commerce project</small></footer>

      {notice && <div className="toast"><Check size={17}/>{notice}</div>}
      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head"><div><p className="eyebrow">YOUR PICKS</p><h2>Your bag <span>({count})</span></h2></div><button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close bag"><X/></button></div>
        {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={34}/><h3>Your bag is waiting</h3><p>Looks like you haven't added anything yet.</p><button className="primary-btn" onClick={() => setCartOpen(false)}>Start shopping <ArrowRight size={16}/></button></div> :
        <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><h3>{item.name}</h3><p>{money(item.price)}</p><div className="qty"><button onClick={() => changeQty(item.id, -1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.qty}</span><button onClick={() => changeQty(item.id, 1)} aria-label="Increase quantity"><Plus size={13}/></button><button className="remove" onClick={() => removeItem(item.id)} aria-label="Remove item"><Trash2 size={14}/></button></div></div></div>)}</div>
        <div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="checkout-btn" onClick={() => alert("Demo checkout — connect a payment provider to accept orders.")}>Continue to checkout <ArrowRight size={17}/></button></div></>}
      </aside></div>}
    </div>
  );
}
export default App;