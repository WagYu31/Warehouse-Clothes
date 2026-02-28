import { useState } from 'react';
import {
    Users, Plus, Search, Edit, Trash2, Shield, Store, Truck,
    Globe, Eye, MoreHorizontal, Mail, Phone, Calendar, CheckCircle,
    XCircle, Filter
} from 'lucide-react';

const roles = [
    { id: 'super-admin', label: 'Super Admin', color: 'rose', icon: Shield, desc: 'Full system access' },
    { id: 'store-admin', label: 'Store Admin', color: 'purple', icon: Store, desc: 'Manage specific store' },
    { id: 'online-admin', label: 'Online Sales Admin', color: 'blue', icon: Globe, desc: 'Manage online channels' },
    { id: 'warehouse', label: 'Warehouse Staff', color: 'emerald', icon: Truck, desc: 'Warehouse operations' },
    { id: 'cashier', label: 'Cashier / POS', color: 'amber', icon: Store, desc: 'Point of Sales only' },
];

const stores = [
    'HQ — Main Office',
    'Store Jakarta Selatan',
    'Store Bandung',
    'Store Surabaya',
    'Online — Shopee',
    'Online — Tokopedia',
    'Online — Website',
    'Warehouse Utama',
    'Warehouse Tangerang',
];

const users = [
    { id: 1, name: 'Andi Wijaya', email: 'andi@warehouse.id', phone: '+62 812-3456-7890', role: 'super-admin', store: 'HQ — Main Office', status: 'active', lastLogin: '2026-02-28 23:45', avatar: '👨‍💼', joinDate: '2024-06-15' },
    { id: 2, name: 'Sari Permata', email: 'sari@warehouse.id', phone: '+62 813-2222-3333', role: 'store-admin', store: 'Store Jakarta Selatan', status: 'active', lastLogin: '2026-02-28 22:10', avatar: '👩‍💼', joinDate: '2024-08-20' },
    { id: 3, name: 'Budi Hartono', email: 'budi@warehouse.id', phone: '+62 857-4444-5555', role: 'store-admin', store: 'Store Bandung', status: 'active', lastLogin: '2026-02-28 18:30', avatar: '👨‍💼', joinDate: '2024-09-10' },
    { id: 4, name: 'Dewi Kusuma', email: 'dewi@warehouse.id', phone: '+62 878-6666-7777', role: 'store-admin', store: 'Store Surabaya', status: 'active', lastLogin: '2026-02-27 20:15', avatar: '👩‍💼', joinDate: '2025-01-05' },
    { id: 5, name: 'Rizky Fadillah', email: 'rizky@warehouse.id', phone: '+62 821-8888-9999', role: 'online-admin', store: 'Online — Shopee', status: 'active', lastLogin: '2026-02-28 21:45', avatar: '👨‍💻', joinDate: '2025-02-14' },
    { id: 6, name: 'Nina Safitri', email: 'nina@warehouse.id', phone: '+62 838-1111-0000', role: 'online-admin', store: 'Online — Tokopedia', status: 'active', lastLogin: '2026-02-28 19:20', avatar: '👩‍💻', joinDate: '2025-03-01' },
    { id: 7, name: 'Fajar Nugroho', email: 'fajar@warehouse.id', phone: '+62 859-3333-2222', role: 'online-admin', store: 'Online — Website', status: 'active', lastLogin: '2026-02-28 17:00', avatar: '👨‍💻', joinDate: '2025-03-15' },
    { id: 8, name: 'Hendra Gunawan', email: 'hendra@warehouse.id', phone: '+62 815-5555-4444', role: 'warehouse', store: 'Warehouse Utama', status: 'active', lastLogin: '2026-02-28 16:30', avatar: '👷', joinDate: '2024-07-20' },
    { id: 9, name: 'Yusuf Maulana', email: 'yusuf@warehouse.id', phone: '+62 852-7777-6666', role: 'warehouse', store: 'Warehouse Utama', status: 'active', lastLogin: '2026-02-28 16:30', avatar: '👷', joinDate: '2024-10-08' },
    { id: 10, name: 'Agung Prasetyo', email: 'agung@warehouse.id', phone: '+62 823-9999-8888', role: 'warehouse', store: 'Warehouse Tangerang', status: 'active', lastLogin: '2026-02-28 15:00', avatar: '👷', joinDate: '2025-01-20' },
    { id: 11, name: 'Lisa Andriani', email: 'lisa@warehouse.id', phone: '+62 831-0000-1111', role: 'cashier', store: 'Store Jakarta Selatan', status: 'active', lastLogin: '2026-02-28 21:00', avatar: '👩‍🦰', joinDate: '2025-04-01' },
    { id: 12, name: 'Dimas Saputra', email: 'dimas@warehouse.id', phone: '+62 896-2222-3333', role: 'cashier', store: 'Store Bandung', status: 'inactive', lastLogin: '2026-02-20 12:00', avatar: '👨', joinDate: '2025-05-10' },
    { id: 13, name: 'Putri Ramadhani', email: 'putri@warehouse.id', phone: '+62 817-4444-5555', role: 'cashier', store: 'Store Surabaya', status: 'active', lastLogin: '2026-02-28 20:30', avatar: '👩', joinDate: '2025-06-15' },
];

export default function UserManagement() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRole, setSelectedRole] = useState('all');
    const [selectedUser, setSelectedUser] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);

    const filtered = users.filter(u => {
        const matchSearch = !searchQuery ||
            u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.store.toLowerCase().includes(searchQuery.toLowerCase());
        const matchRole = selectedRole === 'all' || u.role === selectedRole;
        return matchSearch && matchRole;
    });

    const getRoleConfig = (roleId) => roles.find(r => r.id === roleId) || roles[0];

    return (
        <div className="fade-in">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1>User Management</h1>
                    <p>Manage system users, roles, and store assignments</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                    <Plus size={16} /> Add User
                </button>
            </div>

            {/* Role Stats */}
            <div className="grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', marginBottom: 'var(--space-lg)' }}>
                {roles.map(role => {
                    const Icon = role.icon;
                    const count = users.filter(u => u.role === role.id).length;
                    return (
                        <div
                            key={role.id}
                            className={`card stat-card ${role.color}`}
                            style={{ cursor: 'pointer', border: selectedRole === role.id ? '1px solid var(--accent-blue)' : undefined }}
                            onClick={() => setSelectedRole(selectedRole === role.id ? 'all' : role.id)}
                        >
                            <div className="stat-icon"><Icon size={20} /></div>
                            <div className="stat-value">{count}</div>
                            <div className="stat-label">{role.label}</div>
                        </div>
                    );
                })}
            </div>

            {/* Search & Filter */}
            <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)', alignItems: 'center' }}>
                <div className="search-bar" style={{ flex: 1, maxWidth: 400 }}>
                    <Search size={16} className="search-icon" />
                    <input
                        placeholder="Search users by name, email, or store..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="filter-chips">
                    <button
                        className={`filter-chip ${selectedRole === 'all' ? 'active' : ''}`}
                        onClick={() => setSelectedRole('all')}
                    >All Roles</button>
                    {roles.map(r => (
                        <button
                            key={r.id}
                            className={`filter-chip ${selectedRole === r.id ? 'active' : ''}`}
                            onClick={() => setSelectedRole(r.id)}
                        >{r.label}</button>
                    ))}
                </div>
            </div>

            {/* Users Table */}
            <div className="card" style={{ padding: 0 }}>
                <div style={{
                    padding: 'var(--space-md) var(--space-lg)',
                    borderBottom: '1px solid var(--border-secondary)',
                    fontSize: 'var(--font-sm)', color: 'var(--text-secondary)',
                }}>
                    Showing <strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> of {users.length} users
                </div>
                <div className="data-table-container" style={{ border: 'none', borderRadius: 0 }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Role</th>
                                <th>Store / Channel</th>
                                <th>Status</th>
                                <th>Last Login</th>
                                <th>Joined</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(user => {
                                const rc = getRoleConfig(user.role);
                                const RIcon = rc.icon;
                                return (
                                    <tr key={user.id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{
                                                    width: 38, height: 38, borderRadius: 'var(--radius-md)',
                                                    background: 'var(--bg-glass)', display: 'flex', alignItems: 'center',
                                                    justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0,
                                                    border: '1px solid var(--border-secondary)',
                                                }}>{user.avatar}</div>
                                                <div>
                                                    <div style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{user.name}</div>
                                                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`badge ${rc.color}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                                <RIcon size={11} /> {rc.label}
                                            </span>
                                        </td>
                                        <td style={{ fontSize: 'var(--font-sm)' }}>{user.store}</td>
                                        <td>
                                            <span style={{
                                                display: 'inline-flex', alignItems: 'center', gap: 4,
                                                fontSize: 'var(--font-xs)', fontWeight: 600,
                                                color: user.status === 'active' ? 'var(--accent-emerald)' : 'var(--accent-rose)',
                                            }}>
                                                {user.status === 'active' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                                                {user.status}
                                            </span>
                                        </td>
                                        <td style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>{user.lastLogin}</td>
                                        <td style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{user.joinDate}</td>
                                        <td>
                                            <div style={{ display: 'flex', gap: 4 }}>
                                                <button className="btn btn-ghost btn-sm" onClick={() => setSelectedUser(user)} title="View">
                                                    <Eye size={14} />
                                                </button>
                                                <button className="btn btn-ghost btn-sm" title="Edit">
                                                    <Edit size={14} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* User Detail Modal */}
            {selectedUser && (
                <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 520 }}>
                        <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
                            <div style={{
                                width: 56, height: 56, borderRadius: 'var(--radius-lg)',
                                background: 'var(--bg-glass)', display: 'flex', alignItems: 'center',
                                justifyContent: 'center', fontSize: '2rem',
                                border: '1px solid var(--border-secondary)',
                            }}>{selectedUser.avatar}</div>
                            <div>
                                <h2 style={{ margin: 0, fontSize: 'var(--font-xl)' }}>{selectedUser.name}</h2>
                                <span className={`badge ${getRoleConfig(selectedUser.role).color}`} style={{ marginTop: 4 }}>
                                    {getRoleConfig(selectedUser.role).label}
                                </span>
                            </div>
                            <span style={{
                                marginLeft: 'auto',
                                display: 'inline-flex', alignItems: 'center', gap: 4,
                                fontSize: 'var(--font-sm)', fontWeight: 600,
                                color: selectedUser.status === 'active' ? 'var(--accent-emerald)' : 'var(--accent-rose)',
                            }}>
                                {selectedUser.status === 'active' ? <CheckCircle size={14} /> : <XCircle size={14} />}
                                {selectedUser.status}
                            </span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
                            {[
                                { icon: Mail, label: 'Email', value: selectedUser.email },
                                { icon: Phone, label: 'Phone', value: selectedUser.phone },
                                { icon: Store, label: 'Store / Channel', value: selectedUser.store },
                                { icon: Calendar, label: 'Joined', value: selectedUser.joinDate },
                                { icon: Shield, label: 'Role', value: getRoleConfig(selectedUser.role).label },
                                { icon: Calendar, label: 'Last Login', value: selectedUser.lastLogin },
                            ].map((info, i) => {
                                const Icon = info.icon;
                                return (
                                    <div key={i}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 4 }}>
                                            <Icon size={12} /> {info.label}
                                        </div>
                                        <div style={{ fontSize: 'var(--font-sm)', fontWeight: 500 }}>{info.value}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Permissions */}
                        <div style={{
                            padding: 'var(--space-md)', background: 'var(--bg-glass)',
                            borderRadius: 'var(--radius-md)', border: '1px solid var(--border-secondary)',
                            marginBottom: 'var(--space-lg)',
                        }}>
                            <div style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-sm)' }}>
                                Access Permissions
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                {(() => {
                                    const perms = {
                                        'super-admin': ['Dashboard', 'Products', 'Inventory', 'Warehouse', 'Procurement', 'Supply Chain', 'POS', 'Orders', 'Users', 'Settings'],
                                        'store-admin': ['Dashboard', 'Products', 'Inventory', 'POS', 'Orders'],
                                        'online-admin': ['Dashboard', 'Products', 'Inventory', 'Orders'],
                                        'warehouse': ['Dashboard', 'Inventory', 'Warehouse', 'Procurement'],
                                        'cashier': ['POS', 'Orders'],
                                    };
                                    return (perms[selectedUser.role] || []).map(p => (
                                        <span key={p} className="badge blue" style={{ fontSize: 10 }}>{p}</span>
                                    ));
                                })()}
                            </div>
                        </div>

                        <div className="form-actions">
                            <button className="btn btn-secondary" onClick={() => setSelectedUser(null)}>Close</button>
                            <button className="btn btn-primary"><Edit size={14} /> Edit User</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add User Modal */}
            {showAddModal && (
                <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <h2>Add New User</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input placeholder="Enter full name..." />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" placeholder="user@warehouse.id" />
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                            <div className="form-group">
                                <label>Phone</label>
                                <input placeholder="+62 xxx-xxxx-xxxx" />
                            </div>
                            <div className="form-group">
                                <label>Role</label>
                                <select>
                                    <option value="">Select role...</option>
                                    {roles.map(r => <option key={r.id} value={r.id}>{r.label} — {r.desc}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Assigned Store / Channel</label>
                            <select>
                                <option value="">Select store or channel...</option>
                                {stores.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                            <div className="form-group">
                                <label>Password</label>
                                <input type="password" placeholder="Set password..." />
                            </div>
                            <div className="form-group">
                                <label>Confirm Password</label>
                                <input type="password" placeholder="Confirm password..." />
                            </div>
                        </div>
                        <div className="form-actions">
                            <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                            <button className="btn btn-primary" onClick={() => setShowAddModal(false)}>
                                <Plus size={16} /> Create User
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
