import { Search, Bell, User, ChevronRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const routeNames = {
    '/': 'Dashboard',
    '/products': 'Products',
    '/inventory': 'Inventory',
    '/warehouse': 'Warehouse',
    '/procurement': 'Procurement',
    '/supply-chain': 'Supply Chain',
    '/pos': 'Point of Sales',
    '/orders': 'Orders',
    '/users': 'Users',
};

export default function Header({ collapsed }) {
    const location = useLocation();
    const currentPage = routeNames[location.pathname] || 'Dashboard';

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            left: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
            right: 0,
            height: 'var(--header-height)',
            background: 'rgba(6, 11, 24, 0.8)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderBottom: '1px solid var(--border-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            zIndex: 90,
            transition: 'left var(--transition-base)',
        }}>
            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>Home</span>
                <ChevronRight size={14} color="var(--text-tertiary)" />
                <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-primary)', fontWeight: 600 }}>{currentPage}</span>
            </div>

            {/* Right side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {/* Search */}
                <div className="search-bar" style={{ width: 280 }}>
                    <Search size={16} className="search-icon" />
                    <input placeholder="Search anything..." />
                    <span style={{
                        fontSize: '11px',
                        color: 'var(--text-tertiary)',
                        background: 'var(--bg-tertiary)',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        border: '1px solid var(--border-secondary)',
                    }}>⌘K</span>
                </div>

                {/* Notifications */}
                <button style={{
                    position: 'relative',
                    width: 40,
                    height: 40,
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-secondary)',
                    transition: 'all var(--transition-fast)',
                }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-glass)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                    <Bell size={20} />
                    <span style={{
                        position: 'absolute',
                        top: 6,
                        right: 6,
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: 'var(--accent-rose)',
                        border: '2px solid var(--bg-primary)',
                    }} />
                </button>

                {/* User */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '6px 12px 6px 6px',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-glass)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                >
                    <div style={{
                        width: 32,
                        height: 32,
                        borderRadius: 'var(--radius-sm)',
                        background: 'linear-gradient(135deg, var(--accent-emerald), var(--accent-blue))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <User size={16} color="white" />
                    </div>
                    <div>
                        <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600, lineHeight: 1.2 }}>Admin</div>
                        <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>Manager</div>
                    </div>
                </div>
            </div>
        </header>
    );
}
