import { useState } from 'react';
import { Search, Minus, Plus, X, CreditCard, Banknote, QrCode, Receipt } from 'lucide-react';
import { products, formatCurrency } from '../data/mockData';

export default function POS() {
    const [cart, setCart] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('cash');

    const filteredProducts = products.filter(p =>
        p.stock > 0 && (!searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === product.id);
            if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const updateQty = (id, delta) => {
        setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));
    };

    const removeItem = (id) => setCart(prev => prev.filter(i => i.id !== id));

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const tax = Math.round(subtotal * 0.11);
    const total = subtotal + tax;

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1>Point of Sales</h1>
                <p>Process transactions and manage retail sales</p>
            </div>

            <div className="pos-layout">
                {/* Products Grid */}
                <div>
                    <div className="search-bar" style={{ marginBottom: 'var(--space-md)' }}>
                        <Search size={16} className="search-icon" />
                        <input
                            placeholder="Search product or scan barcode..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="pos-products">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="pos-item" onClick={() => addToCart(product)}>
                                <div className="pos-item-emoji">{product.image}</div>
                                <div className="pos-item-name">{product.name.length > 25 ? product.name.substring(0, 25) + '...' : product.name}</div>
                                <div className="pos-item-price">{formatCurrency(product.price)}</div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginTop: 4 }}>
                                    Stock: {product.stock}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cart */}
                <div className="pos-cart">
                    <div className="pos-cart-header">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 700 }}>🛒 Current Order</h3>
                            <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                                {cart.length} item{cart.length !== 1 ? 's' : ''}
                            </span>
                        </div>
                    </div>

                    <div className="pos-cart-items">
                        {cart.length === 0 ? (
                            <div style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                height: '100%', color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)',
                                gap: 'var(--space-sm)',
                            }}>
                                <span style={{ fontSize: '3rem' }}>🛒</span>
                                <span>Cart is empty</span>
                                <span style={{ fontSize: 'var(--font-xs)' }}>Click products to add</span>
                            </div>
                        ) : (
                            cart.map(item => (
                                <div key={item.id} className="pos-cart-item">
                                    <span style={{ fontSize: '1.4rem' }}>{item.image}</span>
                                    <div className="cart-item-info">
                                        <div className="cart-item-name">{item.name.length > 20 ? item.name.substring(0, 20) + '...' : item.name}</div>
                                        <div className="cart-item-price">{formatCurrency(item.price)}</div>
                                    </div>
                                    <div className="cart-item-qty">
                                        <button onClick={() => updateQty(item.id, -1)}><Minus size={12} /></button>
                                        <span style={{ fontSize: 'var(--font-sm)', fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                                        <button onClick={() => updateQty(item.id, 1)}><Plus size={12} /></button>
                                    </div>
                                    <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600, minWidth: 80, textAlign: 'right' }}>
                                        {formatCurrency(item.price * item.qty)}
                                    </div>
                                    <button onClick={() => removeItem(item.id)} style={{ color: 'var(--accent-rose)', padding: 4 }}>
                                        <X size={14} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="pos-cart-footer">
                        <div className="pos-total-row">
                            <span>Subtotal</span>
                            <span>{formatCurrency(subtotal)}</span>
                        </div>
                        <div className="pos-total-row">
                            <span>Tax (PPN 11%)</span>
                            <span>{formatCurrency(tax)}</span>
                        </div>
                        <div className="pos-total-row grand-total">
                            <span>Total</span>
                            <span>{formatCurrency(total)}</span>
                        </div>

                        <div className="pos-payment-methods">
                            {[
                                { key: 'cash', label: 'Cash', icon: Banknote },
                                { key: 'card', label: 'Card', icon: CreditCard },
                                { key: 'qris', label: 'QRIS', icon: QrCode },
                            ].map(m => {
                                const Icon = m.icon;
                                return (
                                    <button
                                        key={m.key}
                                        className={`pos-payment-btn ${paymentMethod === m.key ? 'active' : ''}`}
                                        onClick={() => setPaymentMethod(m.key)}
                                    >
                                        <Icon size={16} style={{ display: 'block', margin: '0 auto 4px' }} />
                                        {m.label}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: 'var(--space-md)', justifyContent: 'center', padding: '14px' }}
                            disabled={cart.length === 0}
                            onClick={() => {
                                if (cart.length > 0) {
                                    alert(`Order processed!\nTotal: ${formatCurrency(total)}\nPayment: ${paymentMethod.toUpperCase()}`);
                                    setCart([]);
                                }
                            }}
                        >
                            <Receipt size={18} /> Process Payment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
