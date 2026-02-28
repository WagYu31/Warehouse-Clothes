import { useState } from 'react';
import {
    ClipboardList, Clock, TrendingUp, Users, Plus,
    Send, CheckCircle, AlertCircle, FileText, Star, ChevronRight
} from 'lucide-react';
import { purchaseOrders, suppliers, formatCurrency } from '../data/mockData';

const poStatusConfig = {
    draft: { label: 'Draft', badge: 'purple', icon: FileText },
    sent: { label: 'Sent', badge: 'blue', icon: Send },
    partial: { label: 'Partial Received', badge: 'amber', icon: AlertCircle },
    received: { label: 'Received', badge: 'emerald', icon: CheckCircle },
};

export default function Procurement() {
    const [showPOModal, setShowPOModal] = useState(false);
    const [activeTab, setActiveTab] = useState('orders');

    return (
        <div className="fade-in">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1>Procurement</h1>
                    <p>Purchase orders, supplier management, and lead time tracking</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowPOModal(true)}>
                    <Plus size={16} /> Create PO
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-4" style={{ marginBottom: 'var(--space-lg)' }}>
                {[
                    { label: 'Active POs', value: '3', icon: ClipboardList, color: 'blue', desc: '2 sent, 1 partial' },
                    { label: 'Avg Lead Time', value: '14d', icon: Clock, color: 'amber', desc: 'Across all suppliers' },
                    { label: 'Total PO Value', value: 'Rp 142M', icon: TrendingUp, color: 'emerald', desc: 'This quarter' },
                    { label: 'Active Suppliers', value: '5', icon: Users, color: 'purple', desc: 'With ongoing orders' },
                ].map((s, i) => {
                    const Icon = s.icon;
                    return (
                        <div key={i} className={`card stat-card ${s.color}`}>
                            <div className="stat-icon"><Icon size={22} /></div>
                            <div className="stat-value">{s.value}</div>
                            <div className="stat-label">{s.label}</div>
                            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginTop: 4 }}>{s.desc}</div>
                        </div>
                    );
                })}
            </div>

            {/* Tabs */}
            <div className="tabs" style={{ marginBottom: 'var(--space-lg)', display: 'inline-flex' }}>
                <button className={`tab ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                    Purchase Orders
                </button>
                <button className={`tab ${activeTab === 'suppliers' ? 'active' : ''}`} onClick={() => setActiveTab('suppliers')}>
                    Suppliers
                </button>
                <button className={`tab ${activeTab === 'timeline' ? 'active' : ''}`} onClick={() => setActiveTab('timeline')}>
                    Lead Time Tracker
                </button>
            </div>

            {/* Purchase Orders */}
            {activeTab === 'orders' && (
                <div className="card" style={{ padding: 0 }}>
                    <div className="data-table-container" style={{ border: 'none' }}>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>PO Number</th>
                                    <th>Supplier</th>
                                    <th>Items</th>
                                    <th>Total Amount</th>
                                    <th>Status</th>
                                    <th>Created</th>
                                    <th>Expected Delivery</th>
                                    <th>Lead Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {purchaseOrders.map(po => {
                                    const cfg = poStatusConfig[po.status];
                                    return (
                                        <tr key={po.id}>
                                            <td style={{ fontFamily: "'Courier New', monospace", fontWeight: 600, color: 'var(--accent-blue-light)' }}>{po.id}</td>
                                            <td style={{ fontWeight: 500 }}>{po.supplier}</td>
                                            <td>{po.items}</td>
                                            <td style={{ fontWeight: 600 }}>{formatCurrency(po.totalAmount)}</td>
                                            <td><span className={`badge ${cfg.badge}`}>{cfg.label}</span></td>
                                            <td style={{ color: 'var(--text-secondary)' }}>{po.createdAt}</td>
                                            <td style={{ color: 'var(--text-secondary)' }}>{po.expectedDelivery || '—'}</td>
                                            <td>
                                                <span style={{
                                                    display: 'inline-flex', alignItems: 'center', gap: 4,
                                                    fontSize: 'var(--font-xs)', color: po.leadTime > 14 ? 'var(--accent-amber)' : 'var(--accent-emerald)',
                                                }}>
                                                    <Clock size={12} /> {po.leadTime} days
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Suppliers */}
            {activeTab === 'suppliers' && (
                <div className="grid grid-2">
                    {suppliers.map(sup => (
                        <div key={sup.id} className="card" style={{ cursor: 'pointer' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                                <div>
                                    <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600 }}>{sup.name}</h3>
                                    <span className="badge blue" style={{ marginTop: 4 }}>{sup.category}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--accent-amber)' }}>
                                    <Star size={14} fill="var(--accent-amber)" />
                                    <span style={{ fontSize: 'var(--font-sm)', fontWeight: 700 }}>{sup.rating}</span>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginTop: 'var(--space-md)' }}>
                                <div>
                                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 2 }}>On-Time Rate</div>
                                    <div style={{ fontSize: 'var(--font-md)', fontWeight: 700, color: sup.onTimeRate >= 90 ? 'var(--accent-emerald)' : 'var(--accent-amber)' }}>
                                        {sup.onTimeRate}%
                                    </div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 2 }}>Avg Lead Time</div>
                                    <div style={{ fontSize: 'var(--font-md)', fontWeight: 700 }}>{sup.avgLeadTime}d</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 2 }}>Total Orders</div>
                                    <div style={{ fontSize: 'var(--font-md)', fontWeight: 700 }}>{sup.totalOrders}</div>
                                </div>
                            </div>
                            <div style={{
                                marginTop: 'var(--space-md)', paddingTop: 'var(--space-md)',
                                borderTop: '1px solid var(--border-secondary)',
                                fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)',
                            }}>
                                📧 {sup.contact}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Lead Time Tracker */}
            {activeTab === 'timeline' && (
                <div className="card">
                    <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600, marginBottom: 'var(--space-lg)' }}>
                        Lead Time Visualization
                    </h3>
                    <div style={{ padding: 'var(--space-md) 0' }}>
                        {purchaseOrders.filter(po => po.expectedDelivery).map(po => {
                            const cfg = poStatusConfig[po.status];
                            const startDate = new Date(po.createdAt);
                            const endDate = new Date(po.expectedDelivery);
                            const now = new Date('2026-03-01');
                            const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
                            const elapsed = Math.min(100, Math.max(0, ((now - startDate) / (endDate - startDate)) * 100));

                            return (
                                <div key={po.id} style={{
                                    display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                                    padding: '14px 0', borderBottom: '1px solid var(--border-secondary)',
                                }}>
                                    <div style={{ minWidth: 130 }}>
                                        <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--accent-blue-light)' }}>{po.id}</div>
                                        <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{po.supplier}</div>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                                            <span>{po.createdAt}</span>
                                            <span>{po.expectedDelivery}</span>
                                        </div>
                                        <div className="progress-bar" style={{ height: 8 }}>
                                            <div
                                                className={`progress-fill ${po.status === 'received' ? 'emerald' : elapsed > 80 ? 'amber' : 'blue'}`}
                                                style={{ width: `${po.status === 'received' ? 100 : elapsed}%` }}
                                            />
                                        </div>
                                    </div>
                                    <div style={{ minWidth: 80, textAlign: 'right' }}>
                                        <span className={`badge ${cfg.badge}`}>{cfg.label}</span>
                                    </div>
                                    <div style={{ minWidth: 60, textAlign: 'right', fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                                        {totalDays}d
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Create PO Modal */}
            {showPOModal && (
                <div className="modal-overlay" onClick={() => setShowPOModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <h2>Create Purchase Order</h2>
                        <div className="form-group">
                            <label>Supplier</label>
                            <select>
                                <option value="">Select supplier...</option>
                                {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                            <div className="form-group">
                                <label>Expected Delivery</label>
                                <input type="date" />
                            </div>
                            <div className="form-group">
                                <label>Priority</label>
                                <select>
                                    <option>Normal</option>
                                    <option>High</option>
                                    <option>Urgent</option>
                                </select>
                            </div>
                        </div>
                        <div style={{
                            marginTop: 'var(--space-md)', marginBottom: 'var(--space-md)',
                            padding: 'var(--space-md)', background: 'var(--bg-glass)',
                            borderRadius: 'var(--radius-md)', border: '1px solid var(--border-secondary)',
                        }}>
                            <div style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 'var(--space-sm)', textTransform: 'uppercase' }}>
                                Line Items
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 'var(--space-sm)' }}>
                                <input placeholder="Product / SKU" style={{
                                    padding: '8px 12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)',
                                    borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 'var(--font-sm)',
                                }} />
                                <input placeholder="Qty" type="number" style={{
                                    padding: '8px 12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)',
                                    borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 'var(--font-sm)',
                                }} />
                                <input placeholder="Unit Price" type="number" style={{
                                    padding: '8px 12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)',
                                    borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 'var(--font-sm)',
                                }} />
                            </div>
                            <button className="btn btn-ghost btn-sm" style={{ marginTop: 'var(--space-sm)' }}>
                                <Plus size={14} /> Add Line Item
                            </button>
                        </div>
                        <div className="form-group">
                            <label>Notes</label>
                            <textarea rows={3} placeholder="Additional notes..." />
                        </div>
                        <div className="form-actions">
                            <button className="btn btn-secondary" onClick={() => setShowPOModal(false)}>Cancel</button>
                            <button className="btn btn-primary" onClick={() => setShowPOModal(false)}>
                                <FileText size={16} /> Create Draft PO
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
