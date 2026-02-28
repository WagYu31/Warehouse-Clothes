import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Plus, Eye, Edit, ShoppingCart, Grid3X3, List, ChevronDown } from 'lucide-react';
import { products, categories, formatCurrency } from '../data/mockData';

export default function Products() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [sortBy, setSortBy] = useState('name');
    const [viewMode, setViewMode] = useState('grid');
    const [showAddModal, setShowAddModal] = useState(false);

    const filtered = useMemo(() => {
        let result = [...products];
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            result = result.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
        }
        if (selectedCategory !== 'all') result = result.filter(p => p.category === selectedCategory);
        if (selectedStatus !== 'all') result = result.filter(p => p.status === selectedStatus);
        if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
        else if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
        else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
        else if (sortBy === 'stock') result.sort((a, b) => a.stock - b.stock);
        return result;
    }, [searchQuery, selectedCategory, selectedStatus, sortBy]);

    return (
        <div className="fade-in">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1>Products</h1>
                    <p>Manage your product catalog and SKU inventory</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                    <Plus size={18} /> Add Product
                </button>
            </div>

            {/* Toolbar */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                marginBottom: 'var(--space-lg)',
                flexWrap: 'wrap',
            }}>
                <div className="search-bar" style={{ flex: 1, minWidth: 250 }}>
                    <Search size={16} className="search-icon" />
                    <input
                        placeholder="Search products by name or SKU..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                    <button
                        className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setViewMode('grid')}
                    >
                        <Grid3X3 size={16} />
                    </button>
                    <button
                        className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setViewMode('list')}
                    >
                        <List size={16} />
                    </button>
                </div>
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                        padding: '8px 14px', borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-glass)', border: '1px solid var(--border-secondary)',
                        color: 'var(--text-primary)', fontSize: 'var(--font-sm)',
                    }}
                >
                    <option value="name">Sort by Name</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="stock">Stock Level</option>
                </select>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-xl)' }}>
                {/* Filter Sidebar */}
                <div className="filter-sidebar" style={{ display: viewMode === 'grid' ? 'block' : 'none' }}>
                    <div className="card" style={{ position: 'sticky', top: 'calc(var(--header-height) + var(--space-lg))' }}>
                        <div className="filter-section">
                            <h3>Category</h3>
                            <div
                                className={`filter-option ${selectedCategory === 'all' ? 'active' : ''}`}
                                onClick={() => setSelectedCategory('all')}
                            >
                                All Products
                                <span className="filter-count">{products.length}</span>
                            </div>
                            {categories.map(cat => (
                                <div
                                    key={cat.id}
                                    className={`filter-option ${selectedCategory === cat.id ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(cat.id)}
                                >
                                    {cat.name}
                                    <span className="filter-count">{cat.count}</span>
                                </div>
                            ))}
                        </div>

                        <div className="filter-section">
                            <h3>Stock Status</h3>
                            {[
                                { value: 'all', label: 'All Status' },
                                { value: 'in-stock', label: 'In Stock' },
                                { value: 'low-stock', label: 'Low Stock' },
                                { value: 'out-of-stock', label: 'Out of Stock' },
                            ].map(opt => (
                                <div
                                    key={opt.value}
                                    className={`filter-option ${selectedStatus === opt.value ? 'active' : ''}`}
                                    onClick={() => setSelectedStatus(opt.value)}
                                >
                                    {opt.label}
                                </div>
                            ))}
                        </div>

                        <div className="filter-section">
                            <h3>Price Range</h3>
                            <div style={{ padding: '8px 0' }}>
                                <input
                                    type="range"
                                    min="0"
                                    max="2000000"
                                    style={{
                                        width: '100%', accentColor: 'var(--accent-blue)',
                                        background: 'var(--bg-tertiary)', borderRadius: 4,
                                    }}
                                />
                                <div style={{
                                    display: 'flex', justifyContent: 'space-between',
                                    fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginTop: 4,
                                }}>
                                    <span>Rp 0</span>
                                    <span>Rp 2.000.000</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div style={{ flex: 1 }}>
                    <div style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        marginBottom: 'var(--space-md)',
                    }}>
                        <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
                            Showing <strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> products
                        </span>
                    </div>

                    {viewMode === 'grid' ? (
                        <div className="product-grid">
                            {filtered.map((product, i) => (
                                <div key={product.id} className="product-card" style={{ animationDelay: `${i * 0.05}s` }}>
                                    <div className="product-image">
                                        <span style={{ fontSize: '4rem' }}>{product.image}</span>
                                        {product.originalPrice && (
                                            <div className="product-badge">
                                                <span className="badge rose">
                                                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                                                </span>
                                            </div>
                                        )}
                                        <div className="product-actions">
                                            <button className="action-btn" title="View"><Eye size={16} /></button>
                                            <button className="action-btn" title="Edit"><Edit size={16} /></button>
                                            <button className="action-btn" title="Add to Order"><ShoppingCart size={16} /></button>
                                        </div>
                                    </div>
                                    <div className="product-info">
                                        <div className="product-category">{product.category}</div>
                                        <div className="product-name">{product.name}</div>
                                        <div className="product-sku">{product.sku}</div>
                                        <div className="product-footer">
                                            <div>
                                                <div className="product-price">{formatCurrency(product.price)}</div>
                                                {product.originalPrice && (
                                                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', textDecoration: 'line-through' }}>
                                                        {formatCurrency(product.originalPrice)}
                                                    </div>
                                                )}
                                            </div>
                                            <div className={`product-stock ${product.status}`}>
                                                <span className="product-stock-dot" />
                                                {product.stock} pcs
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        /* List View */
                        <div className="data-table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>SKU</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Location</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map(product => (
                                        <tr key={product.id}>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                    <span style={{ fontSize: '1.5rem' }}>{product.image}</span>
                                                    <span style={{ fontWeight: 500 }}>{product.name}</span>
                                                </div>
                                            </td>
                                            <td style={{ fontFamily: "'Courier New', monospace", color: 'var(--text-secondary)' }}>{product.sku}</td>
                                            <td><span className="badge blue">{product.category}</span></td>
                                            <td style={{ fontWeight: 600 }}>{formatCurrency(product.price)}</td>
                                            <td>{product.stock}</td>
                                            <td style={{ color: 'var(--text-secondary)' }}>{product.location}</td>
                                            <td>
                                                <span className={`badge ${product.status === 'in-stock' ? 'emerald' : product.status === 'low-stock' ? 'amber' : 'rose'}`}>
                                                    {product.status.replace('-', ' ')}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Add Product Modal */}
            {showAddModal && (
                <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <h2>Add New Product</h2>
                        <div className="form-group">
                            <label>Product Name</label>
                            <input placeholder="Enter product name..." />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                            <div className="form-group">
                                <label>SKU Code</label>
                                <input placeholder="e.g. APR-TEE-025" />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select>
                                    <option value="">Select category...</option>
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                            <div className="form-group">
                                <label>Price (IDR)</label>
                                <input type="number" placeholder="0" />
                            </div>
                            <div className="form-group">
                                <label>Initial Stock</label>
                                <input type="number" placeholder="0" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Warehouse Location</label>
                            <input placeholder="e.g. A1-R1" />
                        </div>
                        <div className="form-actions">
                            <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                            <button className="btn btn-primary" onClick={() => setShowAddModal(false)}>
                                <Plus size={16} /> Add Product
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
