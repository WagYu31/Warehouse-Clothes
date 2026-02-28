import { useState } from 'react';
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
    Package, AlertTriangle, XCircle, TrendingUp,
    Search, Filter, Download, RefreshCw, ArrowUpDown
} from 'lucide-react';
import { products, inventoryMovement, formatCurrency, formatNumber } from '../data/mockData';

const invStats = [
    { label: 'Total Items', value: '2,847', icon: Package, color: 'blue', desc: 'Across all SKUs' },
    { label: 'Low Stock', value: '5', icon: AlertTriangle, color: 'amber', desc: 'Below minimum threshold' },
    { label: 'Out of Stock', value: '2', icon: XCircle, color: 'rose', desc: 'Needs immediate reorder' },
    { label: 'Overstock', value: '3', icon: TrendingUp, color: 'purple', desc: 'Above maximum threshold' },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div style={{
                background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)',
                borderRadius: 'var(--radius-md)', padding: '12px 16px', boxShadow: 'var(--shadow-lg)',
            }}>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 4 }}>{label}</p>
                {payload.map((e, i) => (
                    <p key={i} style={{ fontSize: 'var(--font-sm)', color: e.color, fontWeight: 600 }}>
                        {e.name}: {e.value} units
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function Inventory() {
    const [search, setSearch] = useState('');
    const [sortCol, setSortCol] = useState('sku');
    const [sortDir, setSortDir] = useState('asc');

    const sortedProducts = [...products]
        .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => {
            let va = a[sortCol], vb = b[sortCol];
            if (typeof va === 'string') return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
            return sortDir === 'asc' ? va - vb : vb - va;
        });

    const handleSort = (col) => {
        if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortCol(col); setSortDir('asc'); }
    };

    const discrepancies = [
        { sku: 'APR-TEE-004', expected: 420, actual: 412, diff: -8, reason: 'Shrinkage — under investigation' },
        { sku: 'ACC-BNE-011', expected: 552, actual: 567, diff: +15, reason: 'Count correction — updated' },
        { sku: 'FTW-SNK-007', expected: 148, actual: 145, diff: -3, reason: 'Damaged in transit' },
    ];

    return (
        <div className="fade-in">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1>Inventory Management</h1>
                    <p>Track stock levels, FIFO dates, and movement history</p>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                    <button className="btn btn-secondary"><Download size={16} /> Export</button>
                    <button className="btn btn-primary"><RefreshCw size={16} /> Sync Stock</button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-4" style={{ marginBottom: 'var(--space-lg)' }}>
                {invStats.map((s, i) => {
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

            {/* Charts */}
            <div className="grid grid-2" style={{ marginBottom: 'var(--space-lg)' }}>
                <div className="card">
                    <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600, marginBottom: 'var(--space-md)' }}>Stock Movement</h3>
                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>Weekly inbound vs outbound</p>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={inventoryMovement}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,92,168,0.1)" />
                            <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend wrapperStyle={{ fontSize: 12 }} />
                            <Bar dataKey="inbound" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="outbound" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Stock Discrepancies */}
                <div className="card">
                    <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600, marginBottom: 'var(--space-md)' }}>
                        ⚠️ Stock Discrepancies (Selisih Stok)
                    </h3>
                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>
                        Mismatches between system and physical count
                    </p>
                    {discrepancies.map((d, i) => (
                        <div key={i} style={{
                            display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                            padding: '12px', marginBottom: '8px',
                            background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-secondary)',
                        }}>
                            <div style={{ fontFamily: "'Courier New', monospace", fontSize: 'var(--font-sm)', fontWeight: 600, minWidth: 100 }}>{d.sku}</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 'var(--font-sm)', display: 'flex', gap: 'var(--space-md)' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Expected: {d.expected}</span>
                                    <span style={{ color: 'var(--text-secondary)' }}>Actual: {d.actual}</span>
                                    <span style={{ color: d.diff > 0 ? 'var(--accent-emerald)' : 'var(--accent-rose)', fontWeight: 600 }}>
                                        {d.diff > 0 ? '+' : ''}{d.diff}
                                    </span>
                                </div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginTop: 2 }}>{d.reason}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Inventory Table */}
            <div className="card" style={{ padding: 0 }}>
                <div style={{
                    padding: 'var(--space-lg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    borderBottom: '1px solid var(--border-secondary)',
                }}>
                    <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600 }}>Inventory Details</h3>
                    <div className="search-bar" style={{ width: 280 }}>
                        <Search size={16} className="search-icon" />
                        <input placeholder="Search inventory..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                </div>
                <div className="data-table-container" style={{ border: 'none', borderRadius: 0 }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th onClick={() => handleSort('sku')} style={{ cursor: 'pointer' }}>SKU <ArrowUpDown size={12} style={{ opacity: 0.5 }} /></th>
                                <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>Product <ArrowUpDown size={12} style={{ opacity: 0.5 }} /></th>
                                <th onClick={() => handleSort('stock')} style={{ cursor: 'pointer' }}>Stock <ArrowUpDown size={12} style={{ opacity: 0.5 }} /></th>
                                <th>Min Stock</th>
                                <th>Location</th>
                                <th>Lot #</th>
                                <th>FIFO Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedProducts.map(p => (
                                <tr key={p.id}>
                                    <td style={{ fontFamily: "'Courier New', monospace", fontWeight: 600, color: 'var(--accent-blue-light)' }}>{p.sku}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ fontSize: '1.3rem' }}>{p.image}</span>
                                            <span>{p.name}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span style={{ fontWeight: 700, color: p.stock === 0 ? 'var(--accent-rose)' : p.stock < p.minStock ? 'var(--accent-amber)' : 'var(--text-primary)' }}>
                                            {p.stock}
                                        </span>
                                    </td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{p.minStock}</td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{p.location}</td>
                                    <td style={{ fontFamily: "'Courier New', monospace", fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{p.lot}</td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{p.fifoDate}</td>
                                    <td>
                                        <span className={`badge ${p.status === 'in-stock' ? 'emerald' : p.status === 'low-stock' ? 'amber' : 'rose'}`}>
                                            {p.status.replace('-', ' ')}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
