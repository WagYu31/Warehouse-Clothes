import { useState } from 'react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
    Package, DollarSign, ShoppingCart, AlertTriangle,
    TrendingUp, TrendingDown, ArrowRight, Activity
} from 'lucide-react';
import { products, revenueData, stockDistribution, recentActivity, formatCurrency, formatNumber } from '../data/mockData';

const stats = [
    {
        label: 'Total SKUs',
        value: '2,847',
        trend: '+12.5%',
        trendDir: 'up',
        icon: Package,
        color: 'blue',
    },
    {
        label: 'Monthly Revenue',
        value: 'Rp 81.0M',
        trend: '+8.2%',
        trendDir: 'up',
        icon: DollarSign,
        color: 'emerald',
    },
    {
        label: 'Orders Today',
        value: '47',
        trend: '+23.1%',
        trendDir: 'up',
        icon: ShoppingCart,
        color: 'purple',
    },
    {
        label: 'Stock Alerts',
        value: '7',
        trend: '-3',
        trendDir: 'down',
        icon: AlertTriangle,
        color: 'amber',
    },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-primary)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 16px',
                boxShadow: 'var(--shadow-lg)',
            }}>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 4 }}>{label}</p>
                {payload.map((entry, i) => (
                    <p key={i} style={{ fontSize: 'var(--font-sm)', color: entry.color, fontWeight: 600 }}>
                        {entry.name}: {entry.name === 'revenue' ? formatCurrency(entry.value) : formatNumber(entry.value)}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function Dashboard() {
    return (
        <div className="fade-in">
            <div className="page-header">
                <h1>Dashboard</h1>
                <p>Welcome back! Here's your warehouse overview.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-4" style={{ marginBottom: 'var(--space-lg)' }}>
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div key={i} className={`card stat-card ${stat.color}`} style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="stat-icon"><Icon size={22} /></div>
                            <div className="stat-value">{stat.value}</div>
                            <div className="stat-label">{stat.label}</div>
                            <div className={`stat-trend ${stat.trendDir}`}>
                                {stat.trendDir === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                {stat.trend} vs last month
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Charts Row */}
            <div className="grid grid-2" style={{ marginBottom: 'var(--space-lg)' }}>
                {/* Revenue Chart */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                        <div>
                            <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600 }}>Revenue Overview</h3>
                            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Monthly revenue trend</p>
                        </div>
                        <div className="badge emerald"><TrendingUp size={12} /> +8.2%</div>
                    </div>
                    <ResponsiveContainer width="100%" height={240}>
                        <AreaChart data={revenueData}>
                            <defs>
                                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(56, 92, 168, 0.1)" />
                            <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={v => `${v / 1000000}M`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fill="url(#revenueGrad)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Stock Distribution */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                        <div>
                            <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600 }}>Stock Distribution</h3>
                            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Product stock status overview</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xl)' }}>
                        <ResponsiveContainer width="50%" height={200}>
                            <PieChart>
                                <Pie
                                    data={stockDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {stockDistribution.map((entry, i) => (
                                        <Cell key={i} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={{ flex: 1 }}>
                            {stockDistribution.map((item, i) => (
                                <div key={i} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    marginBottom: '12px',
                                }}>
                                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: item.color }} />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 'var(--font-sm)', fontWeight: 500 }}>{item.name}</div>
                                    </div>
                                    <div style={{ fontSize: 'var(--font-lg)', fontWeight: 700 }}>{item.value}</div>
                                </div>
                            ))}
                            <div style={{
                                marginTop: 'var(--space-md)',
                                padding: 'var(--space-sm) var(--space-md)',
                                background: 'var(--bg-glass)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: 'var(--font-xs)',
                                color: 'var(--text-secondary)',
                            }}>
                                Total: <strong style={{ color: 'var(--text-primary)' }}>25 SKUs</strong> tracked
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-2">
                {/* Recent Activity */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                        <div>
                            <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600 }}>Recent Activity</h3>
                            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Latest warehouse operations</p>
                        </div>
                        <button className="btn btn-ghost btn-sm">
                            View All <ArrowRight size={14} />
                        </button>
                    </div>
                    <div style={{ maxHeight: 340, overflowY: 'auto' }}>
                        {recentActivity.map((activity) => (
                            <div key={activity.id} style={{
                                display: 'flex',
                                gap: '12px',
                                padding: '10px 0',
                                borderBottom: '1px solid var(--border-secondary)',
                            }}>
                                <div style={{ fontSize: '1.4rem', flexShrink: 0, lineHeight: 1 }}>{activity.icon}</div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-primary)', lineHeight: 1.4 }}>{activity.message}</p>
                                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginTop: 2 }}>{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Moving Products */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                        <div>
                            <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600 }}>Top Moving Products</h3>
                            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Highest velocity SKUs this week</p>
                        </div>
                        <button className="btn btn-ghost btn-sm">
                            View All <ArrowRight size={14} />
                        </button>
                    </div>
                    <div>
                        {products.slice(0, 6).map((product, i) => (
                            <div key={product.id} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '10px 0',
                                borderBottom: i < 5 ? '1px solid var(--border-secondary)' : 'none',
                            }}>
                                <div style={{
                                    width: 12, fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', fontWeight: 700,
                                }}>#{i + 1}</div>
                                <div style={{ fontSize: '1.6rem', width: 36, textAlign: 'center' }}>{product.image}</div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontSize: 'var(--font-sm)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.name}</div>
                                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', fontFamily: "'Courier New', monospace" }}>{product.sku}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatCurrency(product.price)}</div>
                                    <div style={{ fontSize: 'var(--font-xs)', color: product.stock > product.minStock ? 'var(--accent-emerald)' : 'var(--accent-amber)' }}>
                                        {product.stock} units
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
