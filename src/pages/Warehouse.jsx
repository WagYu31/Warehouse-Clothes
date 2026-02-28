import { useState } from 'react';
import {
    ArrowDownToLine, ArrowUpFromLine, RotateCcw, Package,
    CheckCircle, Clock, MapPin, Truck, AlertCircle
} from 'lucide-react';
import { warehouseZones, inboundShipments, outboundShipments } from '../data/mockData';

const stages = {
    inbound: [
        { key: 'pending', label: 'Pending', icon: Clock, color: 'var(--text-tertiary)' },
        { key: 'receiving', label: 'Receiving', icon: ArrowDownToLine, color: 'var(--accent-blue)' },
        { key: 'quality-check', label: 'Quality Check', icon: AlertCircle, color: 'var(--accent-amber)' },
        { key: 'put-away', label: 'Put Away', icon: MapPin, color: 'var(--accent-emerald)' },
    ],
    outbound: [
        { key: 'pick', label: 'Pick', icon: Package, color: 'var(--accent-blue)' },
        { key: 'pack', label: 'Pack', icon: Package, color: 'var(--accent-amber)' },
        { key: 'ship', label: 'Ship', icon: Truck, color: 'var(--accent-emerald)' },
    ],
};

export default function WarehousePage() {
    const [activeTab, setActiveTab] = useState('inbound');

    const returnItems = [
        { id: 'RET-001', orderRef: 'ORD-2026-1790', customer: 'Ahmad Fadli', item: 'Retro Sneakers — Cloud White', reason: 'Size exchange', status: 'processing', date: '2026-02-27' },
        { id: 'RET-002', orderRef: 'ORD-2026-1775', customer: 'Sari Dewi', item: 'Premium Oversized Hoodie', reason: 'Color mismatch', status: 'completed', date: '2026-02-25' },
        { id: 'RET-003', orderRef: 'ORD-2026-1768', customer: 'Bambang Tri', item: 'Leather Crossbody Bag', reason: 'Defective zipper', status: 'inspecting', date: '2026-02-24' },
    ];

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1>Warehouse Operations</h1>
                <p>Manage inbound receiving, outbound shipping, and returns</p>
            </div>

            {/* Tabs */}
            <div className="tabs" style={{ marginBottom: 'var(--space-lg)', display: 'inline-flex' }}>
                {[
                    { key: 'inbound', label: 'Inbound', icon: ArrowDownToLine },
                    { key: 'outbound', label: 'Outbound', icon: ArrowUpFromLine },
                    { key: 'returns', label: 'Returns', icon: RotateCcw },
                    { key: 'map', label: 'Warehouse Map', icon: MapPin },
                ].map(t => {
                    const Icon = t.icon;
                    return (
                        <button key={t.key} className={`tab ${activeTab === t.key ? 'active' : ''}`} onClick={() => setActiveTab(t.key)}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon size={14} /> {t.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* Inbound */}
            {activeTab === 'inbound' && (
                <div>
                    <div style={{
                        display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)',
                        overflowX: 'auto', paddingBottom: 'var(--space-sm)',
                    }}>
                        {stages.inbound.map((stage, si) => {
                            const Icon = stage.icon;
                            const items = inboundShipments.filter(s => s.stage === stage.key);
                            return (
                                <div key={stage.key} style={{ flex: 1, minWidth: 250 }}>
                                    <div style={{
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        marginBottom: 'var(--space-md)', paddingBottom: 'var(--space-sm)',
                                        borderBottom: `2px solid ${stage.color}`,
                                    }}>
                                        <Icon size={16} style={{ color: stage.color }} />
                                        <h3 style={{ fontSize: 'var(--font-sm)', fontWeight: 600 }}>{stage.label}</h3>
                                        <span style={{
                                            fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)',
                                            background: 'var(--bg-glass)', padding: '2px 8px', borderRadius: 'var(--radius-full)',
                                        }}>{items.length}</span>
                                    </div>
                                    {items.map(item => (
                                        <div key={item.id} className="kanban-card">
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                                <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--accent-blue-light)' }}>{item.id}</span>
                                                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{item.items} items</span>
                                            </div>
                                            <div style={{ fontSize: 'var(--font-sm)', fontWeight: 500, marginBottom: 4 }}>{item.supplier}</div>
                                            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 8 }}>
                                                PO Ref: {item.poRef}
                                            </div>
                                            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{item.notes}</div>
                                            <div style={{
                                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                marginTop: 10, paddingTop: 8, borderTop: '1px solid var(--border-secondary)',
                                            }}>
                                                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>ETA: {item.eta}</span>
                                            </div>
                                        </div>
                                    ))}
                                    {items.length === 0 && (
                                        <div style={{
                                            padding: 'var(--space-xl)', textAlign: 'center',
                                            color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)',
                                            border: '1px dashed var(--border-secondary)', borderRadius: 'var(--radius-md)',
                                        }}>No items</div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Outbound */}
            {activeTab === 'outbound' && (
                <div style={{ display: 'flex', gap: 'var(--space-md)', overflowX: 'auto' }}>
                    {stages.outbound.map(stage => {
                        const Icon = stage.icon;
                        const items = outboundShipments.filter(s => s.stage === stage.key);
                        return (
                            <div key={stage.key} style={{ flex: 1, minWidth: 260 }}>
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: 8,
                                    marginBottom: 'var(--space-md)', paddingBottom: 'var(--space-sm)',
                                    borderBottom: `2px solid ${stage.color}`,
                                }}>
                                    <Icon size={16} style={{ color: stage.color }} />
                                    <h3 style={{ fontSize: 'var(--font-sm)', fontWeight: 600 }}>{stage.label}</h3>
                                    <span style={{
                                        fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)',
                                        background: 'var(--bg-glass)', padding: '2px 8px', borderRadius: 'var(--radius-full)',
                                    }}>{items.length}</span>
                                </div>
                                {items.map(item => (
                                    <div key={item.id} className="kanban-card">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                            <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--accent-blue-light)' }}>{item.id}</span>
                                            <span className="badge blue" style={{ fontSize: 10 }}>{item.courier}</span>
                                        </div>
                                        <div style={{ fontSize: 'var(--font-sm)', fontWeight: 500, marginBottom: 4 }}>{item.customer}</div>
                                        <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                                            Order: {item.orderRef} · {item.items} items
                                        </div>
                                        <div style={{
                                            marginTop: 10, paddingTop: 8, borderTop: '1px solid var(--border-secondary)',
                                            fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)',
                                        }}>Est. delivery: {item.est}</div>
                                    </div>
                                ))}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Returns */}
            {activeTab === 'returns' && (
                <div className="card" style={{ padding: 0 }}>
                    <div style={{ padding: 'var(--space-lg)', borderBottom: '1px solid var(--border-secondary)' }}>
                        <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600 }}>Return Requests (Retur Barang)</h3>
                        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Track and process product returns</p>
                    </div>
                    <div className="data-table-container" style={{ border: 'none', borderRadius: 0 }}>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Return ID</th>
                                    <th>Order Ref</th>
                                    <th>Customer</th>
                                    <th>Item</th>
                                    <th>Reason</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {returnItems.map(r => (
                                    <tr key={r.id}>
                                        <td style={{ fontFamily: "'Courier New', monospace", fontWeight: 600, color: 'var(--accent-blue-light)' }}>{r.id}</td>
                                        <td style={{ color: 'var(--text-secondary)' }}>{r.orderRef}</td>
                                        <td>{r.customer}</td>
                                        <td>{r.item}</td>
                                        <td><span className="badge amber">{r.reason}</span></td>
                                        <td>
                                            <span className={`badge ${r.status === 'completed' ? 'emerald' : r.status === 'processing' ? 'blue' : 'amber'}`}>
                                                {r.status}
                                            </span>
                                        </td>
                                        <td style={{ color: 'var(--text-secondary)' }}>{r.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Warehouse Map */}
            {activeTab === 'map' && (
                <div>
                    <div className="card" style={{ marginBottom: 'var(--space-lg)' }}>
                        <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600, marginBottom: 'var(--space-sm)' }}>Warehouse Layout — Utilization Heat Map</h3>
                        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
                            Click on a zone to see details. Colors represent utilization level.
                        </p>
                        <div style={{
                            display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)',
                        }}>
                            {[
                                { label: 'High (>75%)', color: 'rgba(244, 63, 94, 0.3)' },
                                { label: 'Medium (40-75%)', color: 'rgba(245, 158, 11, 0.3)' },
                                { label: 'Low (<40%)', color: 'rgba(16, 185, 129, 0.3)' },
                            ].map(l => (
                                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>
                                    <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color }} />
                                    {l.label}
                                </div>
                            ))}
                        </div>
                        <div className="warehouse-map">
                            {warehouseZones.map(zone => (
                                <div key={zone.id} className={`warehouse-zone ${zone.level}`}>
                                    <div style={{ fontWeight: 700, fontSize: 'var(--font-md)' }}>{zone.id}</div>
                                    <div style={{ fontSize: 10, opacity: 0.8 }}>{zone.type}</div>
                                    <div style={{ fontSize: 10, marginTop: 2 }}>
                                        {Math.round(zone.used / zone.capacity * 100)}%
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Zone details table */}
                    <div className="card" style={{ padding: 0 }}>
                        <div className="data-table-container" style={{ border: 'none' }}>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Zone</th>
                                        <th>Type</th>
                                        <th>Capacity</th>
                                        <th>Used</th>
                                        <th>Available</th>
                                        <th>Utilization</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {warehouseZones.map(z => {
                                        const util = Math.round(z.used / z.capacity * 100);
                                        return (
                                            <tr key={z.id}>
                                                <td style={{ fontWeight: 700 }}>{z.id}</td>
                                                <td>{z.type}</td>
                                                <td>{z.capacity}</td>
                                                <td>{z.used}</td>
                                                <td>{z.capacity - z.used}</td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                        <div className="progress-bar" style={{ flex: 1, maxWidth: 100 }}>
                                                            <div
                                                                className={`progress-fill ${util > 75 ? 'rose' : util > 40 ? 'amber' : 'emerald'}`}
                                                                style={{ width: `${util}%` }}
                                                            />
                                                        </div>
                                                        <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600, minWidth: 30 }}>{util}%</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
