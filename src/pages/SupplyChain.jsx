import {
    Factory, Truck, Warehouse, GitBranch, Users,
    ArrowRight, CheckCircle, AlertTriangle, Clock, TrendingUp
} from 'lucide-react';
import { supplyChainData, formatCurrency } from '../data/mockData';

const stageIcons = [Factory, Truck, Warehouse, GitBranch, Users];

export default function SupplyChain() {
    const { stages, metrics, inTransit } = supplyChainData;

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1>Supply Chain</h1>
                <p>End-to-end supply chain pipeline and performance metrics</p>
            </div>

            {/* Pipeline Visualization */}
            <div className="card" style={{ marginBottom: 'var(--space-lg)' }}>
                <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600, marginBottom: 'var(--space-xl)' }}>
                    Supply Chain Pipeline
                </h3>
                <div className="pipeline">
                    {stages.map((stage, i) => {
                        const Icon = stageIcons[i];
                        return (
                            <div key={i} style={{ display: 'contents' }}>
                                <div className="pipeline-stage active">
                                    <div className="stage-icon">
                                        <Icon size={24} />
                                    </div>
                                    <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600, marginBottom: 2 }}>{stage.name}</div>
                                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>
                                        {stage.active}/{stage.count} active
                                    </div>
                                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--accent-blue-light)', fontWeight: 600, marginTop: 4 }}>
                                        Rp {stage.value}
                                    </div>
                                </div>
                                {i < stages.length - 1 && (
                                    <div className="pipeline-arrow" style={{ display: 'flex', alignItems: 'center' }}>
                                        <ArrowRight size={20} />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-3" style={{ marginBottom: 'var(--space-lg)' }}>
                {[
                    { label: 'Fill Rate', value: `${metrics.fillRate}%`, icon: CheckCircle, color: 'emerald', target: '95%' },
                    { label: 'On-Time Delivery', value: `${metrics.onTimeDelivery}%`, icon: Clock, color: 'blue', target: '95%' },
                    { label: 'Avg Cycle Time', value: `${metrics.avgCycleTime} days`, icon: TrendingUp, color: 'purple', target: '< 5 days' },
                    { label: 'Return Rate', value: `${metrics.returnRate}%`, icon: AlertTriangle, color: 'amber', target: '< 3%' },
                    { label: 'Order Accuracy', value: `${metrics.orderAccuracy}%`, icon: CheckCircle, color: 'emerald', target: '99%' },
                    { label: 'Inventory Turnover', value: `${metrics.inventoryTurnover}x`, icon: TrendingUp, color: 'blue', target: '> 8x' },
                ].map((m, i) => {
                    const Icon = m.icon;
                    return (
                        <div key={i} className={`card stat-card ${m.color}`}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div className="stat-icon"><Icon size={20} /></div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>Target: {m.target}</div>
                            </div>
                            <div className="stat-value" style={{ marginTop: 'var(--space-sm)' }}>{m.value}</div>
                            <div className="stat-label">{m.label}</div>
                        </div>
                    );
                })}
            </div>

            {/* In-Transit Shipments */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                    <div>
                        <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600 }}>In-Transit Shipments</h3>
                        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Goods currently in transit across the supply chain</p>
                    </div>
                </div>
                <div className="grid grid-2">
                    {inTransit.map(shipment => (
                        <div key={shipment.id} style={{
                            padding: 'var(--space-md)',
                            background: 'var(--bg-glass)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-secondary)',
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
                                <span style={{ fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--accent-blue-light)' }}>{shipment.id}</span>
                                <span className={`badge ${shipment.status === 'On Track' ? 'emerald' : 'amber'}`}>
                                    {shipment.status}
                                </span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>
                                <div style={{
                                    padding: '4px 10px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)',
                                    fontSize: 'var(--font-xs)', fontWeight: 500,
                                }}>{shipment.from}</div>
                                <ArrowRight size={14} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                                <div style={{
                                    padding: '4px 10px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)',
                                    fontSize: 'var(--font-xs)', fontWeight: 500,
                                }}>{shipment.to}</div>
                            </div>
                            <div className="progress-bar" style={{ marginBottom: 'var(--space-sm)' }}>
                                <div
                                    className={`progress-fill ${shipment.status === 'On Track' ? 'blue' : 'amber'}`}
                                    style={{ width: `${shipment.progress}%` }}
                                />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                                <span>{shipment.items} items</span>
                                <span>ETA: {shipment.eta}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
