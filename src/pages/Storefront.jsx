import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
    Search, ShoppingBag, User, X, Minus, Plus,
    Trash2, ArrowRight, Star, Instagram, Facebook
} from 'lucide-react';
import { products, categories, formatCurrency } from '../data/mockData';
import '../storefront.css';

/* ── product images ── */
const PRODUCT_IMAGES = [
    '/products/product-1.png',
    '/products/product-2.png',
    '/products/product-3.png',
    '/products/product-4.png',
    '/products/product-5.png',
    '/products/product-6.png',
    '/products/product-7.png',
    '/products/product-8.png',
];
const getProductImage = (idx) => PRODUCT_IMAGES[idx % PRODUCT_IMAGES.length];

/* ── Brand categories matching Figma ── */
const BRAND_CATS = [
    { id: 'audi', name: 'AUDI', letter: 'A' },
    { id: 'amg', name: 'AMG', letter: 'A' },
    { id: 'ford', name: 'FORD', letter: 'F' },
    { id: 'opel', name: 'OPEL', letter: 'O' },
    { id: 'bmw', name: 'BMW', letter: 'B' },
    { id: 'edition', name: 'EDITION', letter: 'E' },
];

export default function Storefront() {
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [hoveredProduct, setHoveredProduct] = useState(null);

    const filteredProducts = useMemo(() => products.filter(p => {
        const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
        const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch && p.stock > 0;
    }), [selectedCategory, searchQuery]);

    const featuredProducts = useMemo(() => products.filter(p => p.originalPrice && p.stock > 0).slice(0, 4), []);
    const secondRow = useMemo(() => products.filter(p => p.stock > 0).slice(4, 8), []);

    const addToCart = (product) => {
        setCart(prev => {
            const e = prev.find(i => i.id === product.id);
            if (e) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const updateQty = (id, d) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + d) } : i).filter(i => i.qty > 0));
    const removeItem = (id) => setCart(prev => prev.filter(i => i.id !== id));
    const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);
    const getCategoryName = (id) => categories.find(c => c.id === id)?.name || id;

    /* ── Product Card component ── */
    const ProductCard = ({ product, idx }) => {
        const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
        return (
            <div className="sf-card"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                onClick={() => setSelectedProduct(product)}>
                <div className="sf-card-img">
                    <img src={getProductImage(idx)} alt={product.name} />
                </div>
                <div className="sf-card-info">
                    <h3 className="sf-card-name">{product.name.toUpperCase()}</h3>
                    <p className="sf-card-price">
                        <span className="sf-price-red">{formatCurrency(product.price)}</span>
                        {discount > 0 && <span className="sf-price-strike">{formatCurrency(product.originalPrice)}</span>}
                    </p>
                </div>
                <button
                    className={`sf-card-add ${hoveredProduct === product.id ? 'show' : ''}`}
                    onClick={e => { e.stopPropagation(); addToCart(product); }}>
                    ADD TO CART
                </button>
            </div>
        );
    };

    return (
        <div className="sf">
            {/* ===== ANNOUNCEMENT BAR — Dusty pink ===== */}
            <div className="sf-announcement">
                FREE SHIPPING FROM 30€
            </div>

            {/* ===== NAVIGATION — White bg (Figma exact) ===== */}
            <nav className="sf-nav">
                <div className="sf-nav-top">
                    <div className="sf-nav-left">
                        <button onClick={() => setShowCart(true)} className="sf-nav-icon">
                            <ShoppingBag size={20} />
                            {cartCount > 0 && <span className="sf-cart-badge">{cartCount}</span>}
                        </button>
                    </div>

                    <Link to="/store" className="sf-logo">
                        <span className="sf-logo-script">Sketch</span>
                        <span className="sf-logo-bold">Shirts</span>
                    </Link>

                    <div className="sf-nav-right">
                        <button onClick={() => setShowSearch(!showSearch)} className="sf-nav-icon"><Search size={20} /></button>
                        <Link to="/login" className="sf-nav-icon"><User size={20} /></Link>
                    </div>
                </div>

                {/* Nav links — Figma exact */}
                <div className="sf-nav-links">
                    <a href="#" onClick={e => { e.preventDefault(); setSelectedCategory('all'); }}>HOODIES ▾</a>
                    <a href="#products">RALLYE COOPER EDITION</a>
                    <a href="#products">HANGLOOS PAINTWORKS ▾</a>
                    <a href="#products">PFLEGEHINWEIS</a>
                    <a href="#products">ÜBER MICH</a>
                </div>

                {showSearch && (
                    <div className="sf-search-drop">
                        <div className="sf-search-inner">
                            <Search size={18} />
                            <input autoFocus placeholder="Search products..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                            <button onClick={() => { setShowSearch(false); setSearchQuery(''); }}><X size={18} /></button>
                        </div>
                    </div>
                )}
            </nav>

            {/* ===== HERO — Dark bg, t-shirt on hanger ===== */}
            <section className="sf-hero">
                <div className="sf-hero-text">
                    <p className="sf-hero-label">SKETCH SHIRTS</p>
                    <h1 className="sf-hero-title">The Cool<br />Eight</h1>
                    <p className="sf-hero-desc">This super sports car is known by everyone<br />and lives up to its name</p>
                    <a href="#products" className="sf-btn-shop">SHOP NOW</a>
                </div>
                <div className="sf-hero-img">
                    <img src="/products/hero-tshirt.png" alt="Featured T-Shirt" />
                </div>
            </section>

            {/* ===== POWER BOMBER — 4 product cards ===== */}
            <section className="sf-section sf-section--light sf-section--full">
                <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 50px' }}>
                    <div className="sf-section-head">
                        <h2 className="sf-section-title">POWER BOMBER</h2>
                        <a href="#products" className="sf-section-sub">ALLE ANZEIGEN</a>
                    </div>
                    <div className="sf-grid">
                        {featuredProducts.map((product, idx) => (
                            <ProductCard key={product.id} product={product} idx={idx} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== BULLI TIME 2.0 — 4 product cards ===== */}
            <section className="sf-section sf-section--full">
                <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 50px' }}>
                    <div className="sf-section-head">
                        <h2 className="sf-section-title">BULLI TIME 2.0</h2>
                        <a href="#products" className="sf-section-sub">ALLE ANZEIGEN</a>
                    </div>
                    <div className="sf-grid">
                        {secondRow.map((product, idx) => (
                            <ProductCard key={product.id} product={product} idx={idx + 4} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CATEGORY — Brand logos ===== */}
            <section className="sf-categories">
                <div className="sf-section-head">
                    <h2 className="sf-section-title">CATEGORY</h2>
                </div>
                <div className="sf-cat-row">
                    {BRAND_CATS.map(cat => (
                        <button key={cat.id} className="sf-cat-card" onClick={() => { setSelectedCategory('all'); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }}>
                            <div className="sf-cat-icon">
                                <span className="sf-cat-letter">{cat.letter}</span>
                            </div>
                            <span className="sf-cat-name">{cat.name}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* ===== ALL PRODUCTS ===== */}
            <section className="sf-section" id="products">
                <div className="sf-section-head">
                    <h2 className="sf-section-title">
                        {selectedCategory === 'all' ? 'ALL PRODUCTS' : getCategoryName(selectedCategory).toUpperCase()}
                    </h2>
                    <a href="#products" className="sf-section-sub">ALLE ANZEIGEN</a>
                </div>

                <div className="sf-filter-bar">
                    <button className={`sf-filter-btn ${selectedCategory === 'all' ? 'active' : ''}`} onClick={() => setSelectedCategory('all')}>All</button>
                    {categories.map(c => (
                        <button key={c.id} className={`sf-filter-btn ${selectedCategory === c.id ? 'active' : ''}`} onClick={() => setSelectedCategory(c.id)}>
                            {c.name}
                        </button>
                    ))}
                </div>

                <div className="sf-grid">
                    {filteredProducts.map((product, idx) => (
                        <ProductCard key={product.id} product={product} idx={idx} />
                    ))}
                </div>
            </section>

            {/* ===== FOOTER — Dark (Figma exact) ===== */}
            <footer className="sf-footer">
                {/* Newsletter */}
                <div className="sf-footer-newsletter">
                    <h3>STAY UP TO DATE</h3>
                    <div className="sf-newsletter-row">
                        <input placeholder="Email" />
                        <button>Subscribe</button>
                    </div>
                </div>

                {/* Footer columns */}
                <div className="sf-footer-top">
                    <div className="sf-footer-col">
                        <h4>FOLLOW US</h4>
                        <div className="sf-footer-social-row">
                            <a href="#"><Instagram size={18} /></a>
                            <a href="#"><Facebook size={18} /></a>
                        </div>
                    </div>
                    <div className="sf-footer-col">
                        <h4>PRIVACY POLICY</h4>
                        <a href="#">Terms of Service</a>
                        <a href="#">Shipping Policy</a>
                        <a href="#">Legal Notice</a>
                    </div>
                    <div className="sf-footer-col">
                        <h4>FOOTER MENU</h4>
                        <a href="#">Seek imprint</a>
                        <a href="#">Right of withdrawal</a>
                        <a href="#">Data Protection</a>
                    </div>
                </div>

                {/* Bottom */}
                <div className="sf-footer-bottom">
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 2, marginBottom: 14 }}>
                        <span className="sf-logo-script" style={{ fontSize: '1.4rem' }}>Sketch</span>
                        <span className="sf-logo-bold" style={{ fontSize: '1.4rem' }}>Shirts</span>
                    </div>
                    <div className="sf-footer-pay">
                        <span className="sf-pay-badge">VISA</span>
                        <span className="sf-pay-badge">MC</span>
                        <span className="sf-pay-badge">AMEX</span>
                        <span className="sf-pay-badge">PayPal</span>
                    </div>
                    <p className="sf-footer-copy">© 2023, SketchShirts . Powered by Shopify</p>
                </div>
            </footer>

            {/* ===== CART DRAWER ===== */}
            {showCart && (
                <div className="sf-overlay" onClick={() => setShowCart(false)}>
                    <div className="sf-drawer" onClick={e => e.stopPropagation()}>
                        <div className="sf-drawer-head">
                            <h3>YOUR CART ({cartCount})</h3>
                            <button onClick={() => setShowCart(false)}><X size={20} /></button>
                        </div>
                        <div className="sf-drawer-body">
                            {cart.length === 0 ? (
                                <div className="sf-cart-empty">
                                    <ShoppingBag size={48} strokeWidth={1} />
                                    <p>Your cart is empty</p>
                                    <button className="sf-btn-black" onClick={() => setShowCart(false)}>CONTINUE SHOPPING</button>
                                </div>
                            ) : cart.map((item, idx) => (
                                <div key={item.id} className="sf-cart-item">
                                    <div className="sf-cart-item-img">
                                        <img src={getProductImage(idx)} alt={item.name} />
                                    </div>
                                    <div className="sf-cart-item-info">
                                        <strong>{item.name}</strong>
                                        <span className="sf-cart-item-cat">{getCategoryName(item.category)}</span>
                                        <div className="sf-cart-item-row">
                                            <div className="sf-qty">
                                                <button onClick={() => updateQty(item.id, -1)}><Minus size={12} /></button>
                                                <span>{item.qty}</span>
                                                <button onClick={() => updateQty(item.id, 1)}><Plus size={12} /></button>
                                            </div>
                                            <span className="sf-cart-item-price">{formatCurrency(item.price * item.qty)}</span>
                                        </div>
                                    </div>
                                    <button className="sf-cart-item-rm" onClick={() => removeItem(item.id)}><Trash2 size={14} /></button>
                                </div>
                            ))}
                        </div>
                        {cart.length > 0 && (
                            <div className="sf-drawer-foot">
                                <div className="sf-cart-total">
                                    <span>TOTAL</span>
                                    <span>{formatCurrency(cartTotal)}</span>
                                </div>
                                <p className="sf-cart-note">Shipping & taxes calculated at checkout</p>
                                <button className="sf-btn-black sf-btn-full">CHECKOUT <ArrowRight size={16} /></button>
                                <button className="sf-btn-outline-blk sf-btn-full" onClick={() => setShowCart(false)}>CONTINUE SHOPPING</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ===== PRODUCT DETAIL MODAL ===== */}
            {selectedProduct && (() => {
                const discount = selectedProduct.originalPrice ? Math.round((1 - selectedProduct.price / selectedProduct.originalPrice) * 100) : 0;
                const idx = products.findIndex(p => p.id === selectedProduct.id);
                return (
                    <div className="sf-overlay sf-overlay-center" onClick={() => setSelectedProduct(null)}>
                        <div className="sf-modal" onClick={e => e.stopPropagation()}>
                            <button className="sf-modal-close" onClick={() => setSelectedProduct(null)}><X size={20} /></button>
                            <div className="sf-modal-grid">
                                <div className="sf-modal-img">
                                    <img src={getProductImage(idx)} alt={selectedProduct.name} />
                                </div>
                                <div className="sf-modal-info">
                                    <p className="sf-modal-breadcrumb">HOME / SHOP / {getCategoryName(selectedProduct.category).toUpperCase()}</p>
                                    <h2>{selectedProduct.name.toUpperCase()}</h2>
                                    <div className="sf-modal-rating">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill={i < 4 ? '#FFD700' : 'none'} color="#FFD700" />
                                        ))}
                                        <span>{Math.floor(Math.random() * 200 + 50)} reviews</span>
                                    </div>
                                    <div className="sf-modal-prices">
                                        <span className="sf-price-red-lg">{formatCurrency(selectedProduct.price)}</span>
                                        {discount > 0 && <span className="sf-price-strike">{formatCurrency(selectedProduct.originalPrice)}</span>}
                                    </div>
                                    <p className="sf-modal-desc">
                                        Premium quality material with excellent craftsmanship. Made from high-quality organic cotton for maximum comfort and durability.
                                    </p>
                                    <div className="sf-modal-sizes">
                                        <span className="sf-size-label">SIZE</span>
                                        <div className="sf-size-row">
                                            {['S', 'M', 'L', 'XL', 'XXL'].map(s => (
                                                <button key={s} className="sf-size-btn">{s}</button>
                                            ))}
                                        </div>
                                    </div>
                                    <button className="sf-btn-black sf-btn-full sf-btn-lg"
                                        onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); setShowCart(true); }}>
                                        ADD TO CART
                                    </button>
                                    <div className="sf-modal-meta">
                                        <p>SKU: {selectedProduct.sku}</p>
                                        <p>Availability: <span style={{ color: selectedProduct.stock > 10 ? '#22C55E' : '#EF4444' }}>
                                            {selectedProduct.stock > 10 ? 'In Stock' : `Only ${selectedProduct.stock} left`}
                                        </span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })()}
        </div>
    );
}
