import { useState } from 'react';
import { ShoppingCart, Clock, Package, Truck, CheckCircle, Search, Eye, MoreHorizontal } from 'lucide-react';
import { orders, formatCurrency } from '../data/mockData';

const statusConfig = {
    new: { label: 'New', color: 'blue', icon: ShoppingCart },
    processing: { label: 'Processing', color: 'purple', icon: Clock },
    packed: { label: 'Packed', color: 'amber', icon: Package },
    shipped: { label: 'Shipped', color: 'blue', icon: Truck },
    delivered: { label: 'Delivered', color: 'emerald', icon: CheckCircle },
};

const columns = ['new', 'processing', 'packed', 'shipped', 'delivered'];

export default function Orders() {
    const [viewMode, setViewMode] = useState('kanban');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filtered = orders.filter(o =>
        !searchQuery || o.id.toLowerCase().includes(searchQuery.toLowerCase()) || o.customer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="fade-in">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1>Orders & Fulfillment</h1>
                    <p>Track and manage order pipeline from placement to delivery</p>
                </div>
                <div className="tabs" style={{ display: 'inline-flex' }}>
                    <button className={`tab ${viewMode === 'kanban' ? 'active' : ''}`} onClick={() => setViewMode('kanban')}>Kanban</button>
                    <button className={`tab ${viewMode === 'table' ? 'active' : ''}`} onClick={() => setViewMode('table')}>Table</button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-4" style={{ marginBottom: 'var(--space-lg)' }}>
                {[
                    { label: 'New Orders', value: filtered.filter(o => o.status === 'new').length, color: 'blue' },
                    { label: 'In Progress', value: filtered.filter(o => ['processing', 'packed'].includes(o.status)).length, color: 'amber' },
                    { label: 'Shipped', value: filtered.filter(o => o.status === 'shipped').length, color: 'purple' },
                    { label: 'Delivered', value: filtered.filter(o => o.status === 'delivered').length, color: 'emerald' },
                ].map((s, i) => (
                    <div key={i} className={`card stat-card ${s.color}`}>
                        <div className="stat-value">{s.value}</div>
                        <div className="stat-label">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Search */}
            <div className="search-bar" style={{ marginBottom: 'var(--space-lg)', maxWidth: 400 }}>
                <Search size={16} className="search-icon" />
                <input placeholder="Search orders..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            </div>

            {/* Kanban View */}
            {viewMode === 'kanban' && (
                <div className="kanban-board">
                    {columns.map(status => {
                        const cfg = statusConfig[status];
                        const Icon = cfg.icon;
                        const columnOrders = filtered.filter(o => o.status === status);
                        return (
                            <div key={status} className="kanban-column">
                                <div className="kanban-column-header">
                                    <h3>
                                        <span style={{
                                            width: 8, height: 8, borderRadius: '50%', display: 'inline-block',
                                            background: `var(--accent-${cfg.color === 'blue' ? 'blue' : cfg.color === 'emerald' ? 'emerald' : cfg.color === 'amber' ? 'amber' : cfg.color === 'purple' ? 'purple' : 'blue'})`,
                                        }} />
                                        {cfg.label}
                                    </h3>
                                    <span className="count">{columnOrders.length}</span>
                                </div>
                                {columnOrders.map(order => (
                                    <div key={order.id} className="kanban-card" onClick={() => setSelectedOrder(order)}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                            <span style={{ fontSize: 'var(--font-xs)', fontWeight: 700, color: 'var(--accent-blue-light)' }}>{order.id}</span>
                                            <span className={`badge ${cfg.color}`} style={{ fontSize: 10 }}>{order.channel}</span>
                                        </div>
                                        <div style={{ fontSize: 'var(--font-sm)', fontWeight: 500, marginBottom: 4 }}>{order.customer}</div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>
                                            <span>{order.items} items</span>
                                            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{formatCurrency(order.total)}</span>
                                        </div>
                                        {order.courier && (
                                            <div style={{
                                                marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--border-secondary)',
                                                fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)',
                                                display: 'flex', alignItems: 'center', gap: 4,
                                            }}>
                                                <Truck size={12} /> {order.courier}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Table View */}
            {viewMode === 'table' && (
                <div className="card" style={{ padding: 0 }}>
                    <div className="data-table-container" style={{ border: 'none' }}>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Items</th>
                                    <th>Total</th>
                                    <th>Channel</th>
                                    <th>Courier</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(order => {
                                    const cfg = statusConfig[order.status];
                                    return (
                                        <tr key={order.id}>
                                            <td style={{ fontFamily: "'Courier New', monospace", fontWeight: 600, color: 'var(--accent-blue-light)' }}>{order.id}</td>
                                            <td style={{ fontWeight: 500 }}>{order.customer}</td>
                                            <td>{order.items}</td>
                                            <td style={{ fontWeight: 600 }}>{formatCurrency(order.total)}</td>
                                            <td><span className="badge blue">{order.channel}</span></td>
                                            <td style={{ color: 'var(--text-secondary)' }}>{order.courier || '—'}</td>
                                            <td><span className={`badge ${cfg.color}`}>{cfg.label}</span></td>
                                            <td style={{ color: 'var(--text-secondary)' }}>{order.date}</td>
                                            <td>
                                                <button className="btn btn-ghost btn-sm" onClick={() => setSelectedOrder(order)}>
                                                    <Eye size={14} />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Order Detail Modal */}
            {selectedOrder && (
                <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 500 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                            <h2 style={{ margin: 0 }}>Order Detail</h2>
                            <span className={`badge ${statusConfig[selectedOrder.status].color}`}>
                                {statusConfig[selectedOrder.status].label}
                            </span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                            <div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 2 }}>Order ID</div>
                                <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600, fontFamily: "'Courier New', monospace" }}>{selectedOrder.id}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 2 }}>Customer</div>
                                <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600 }}>{selectedOrder.customer}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 2 }}>Channel</div>
                                <div style={{ fontSize: 'var(--font-sm)' }}>{selectedOrder.channel}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 2 }}>Courier</div>
                                <div style={{ fontSize: 'var(--font-sm)' }}>{selectedOrder.courier || 'Not assigned'}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 2 }}>Items</div>
                                <div style={{ fontSize: 'var(--font-sm)' }}>{selectedOrder.items} items</div>
                            </div>
                            <div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 2 }}>Total</div>
                                <div style={{ fontSize: 'var(--font-lg)', fontWeight: 700 }}>{formatCurrency(selectedOrder.total)}</div>
                            </div>
                        </div>

                        {/* Timeline */}
                        <div style={{ marginBottom: 'var(--space-lg)' }}>
                            <h3 style={{ fontSize: 'var(--font-sm)', fontWeight: 600, marginBottom: 'var(--space-md)' }}>Order Timeline</h3>
                            <div className="timeline">
                                {columns.map((status, i) => {
                                    const cfg = statusConfig[status];
                                    const Icon = cfg.icon;
                                    const isReached = columns.indexOf(selectedOrder.status) >= i;
                                    return (
                                        <div key={status} className="timeline-item" style={{ opacity: isReached ? 1 : 0.3 }}>
                                            <div className="timeline-time">{selectedOrder.date}</div>
                                            <div className="timeline-content" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                <Icon size={14} style={{ color: isReached ? `var(--accent-${cfg.color})` : 'var(--text-tertiary)' }} />
                                                <span>{cfg.label}</span>
                                                {isReached && i === columns.indexOf(selectedOrder.status) && (
                                                    <span className={`badge ${cfg.color}`} style={{ fontSize: 10 }}>Current</span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="form-actions">
                            <button className="btn btn-secondary" onClick={() => setSelectedOrder(null)}>Close</button>
                            <button className="btn btn-primary">Process Next Stage</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
