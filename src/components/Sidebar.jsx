import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Package, BarChart3, Warehouse, ShoppingCart,
    Link2, CreditCard, ClipboardList, ChevronLeft, ChevronRight,
    Settings, HelpCircle, LogOut, Box, Users
} from 'lucide-react';

const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/products', label: 'Products', icon: Package },
    { path: '/inventory', label: 'Inventory', icon: BarChart3 },
    { path: '/warehouse', label: 'Warehouse', icon: Warehouse },
    { path: '/procurement', label: 'Procurement', icon: ClipboardList },
    { path: '/supply-chain', label: 'Supply Chain', icon: Link2 },
    { path: '/pos', label: 'Point of Sales', icon: CreditCard },
    { path: '/orders', label: 'Orders', icon: ShoppingCart },
    { path: '/users', label: 'Users', icon: Users },
];

export default function Sidebar({ collapsed, onToggle }) {
    const location = useLocation();

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`} style={{
            position: 'fixed',
            top: 0,
            left: 0,
            bottom: 0,
            width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
            background: 'var(--bg-secondary)',
            borderRight: '1px solid var(--border-secondary)',
            display: 'flex',
            flexDirection: 'column',
            transition: 'width var(--transition-base)',
            zIndex: 100,
            overflow: 'hidden',
        }}>
            {/* Logo */}
            <div style={{
                padding: collapsed ? '20px 16px' : '20px 24px',
                borderBottom: '1px solid var(--border-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                minHeight: 'var(--header-height)',
            }}>
                <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 'var(--radius-md)',
                    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                }}>
                    <Box size={20} color="white" />
                </div>
                {!collapsed && (
                    <div style={{ overflow: 'hidden' }}>
                        <div style={{
                            fontSize: 'var(--font-lg)',
                            fontWeight: 800,
                            letterSpacing: '-0.03em',
                            color: 'var(--text-primary)',
                            lineHeight: 1.2,
                        }}>WAREHOUSE</div>
                        <div style={{
                            fontSize: 'var(--font-xs)',
                            color: 'var(--text-tertiary)',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                        }}>Management System</div>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: '12px', overflowY: 'auto' }}>
                {!collapsed && (
                    <div style={{
                        fontSize: 'var(--font-xs)',
                        color: 'var(--text-tertiary)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        padding: '8px 12px',
                        fontWeight: 600,
                    }}>Main Menu</div>
                )}
                {navItems.map(({ path, label, icon: Icon }) => {
                    const isActive = location.pathname === path;
                    return (
                        <NavLink
                            key={path}
                            to={path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: collapsed ? '12px' : '10px 12px',
                                borderRadius: 'var(--radius-md)',
                                marginBottom: '2px',
                                color: isActive ? 'var(--accent-blue-light)' : 'var(--text-secondary)',
                                background: isActive ? 'var(--accent-blue-glow)' : 'transparent',
                                transition: 'all var(--transition-fast)',
                                fontSize: 'var(--font-sm)',
                                fontWeight: isActive ? 600 : 400,
                                justifyContent: collapsed ? 'center' : 'flex-start',
                                position: 'relative',
                                textDecoration: 'none',
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.background = 'var(--bg-glass)';
                                    e.currentTarget.style.color = 'var(--text-primary)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.color = 'var(--text-secondary)';
                                }
                            }}
                        >
                            <Icon size={20} style={{ flexShrink: 0 }} />
                            {!collapsed && <span>{label}</span>}
                            {isActive && (
                                <div style={{
                                    position: 'absolute',
                                    right: 0,
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    width: 3,
                                    height: 20,
                                    borderRadius: '3px 0 0 3px',
                                    background: 'var(--accent-blue)',
                                }} />
                            )}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Bottom section */}
            <div style={{
                padding: '12px',
                borderTop: '1px solid var(--border-secondary)',
            }}>
                {!collapsed && (
                    <>
                        <button style={{
                            display: 'flex', alignItems: 'center', gap: '12px',
                            padding: '10px 12px', width: '100%', borderRadius: 'var(--radius-md)',
                            color: 'var(--text-secondary)', fontSize: 'var(--font-sm)',
                            transition: 'all var(--transition-fast)',
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-glass)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                        >
                            <Settings size={18} /> Settings
                        </button>
                        <button style={{
                            display: 'flex', alignItems: 'center', gap: '12px',
                            padding: '10px 12px', width: '100%', borderRadius: 'var(--radius-md)',
                            color: 'var(--text-secondary)', fontSize: 'var(--font-sm)',
                            transition: 'all var(--transition-fast)',
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-glass)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                        >
                            <HelpCircle size={18} /> Help & Support
                        </button>
                    </>
                )}

                {/* Collapse button */}
                <button
                    onClick={onToggle}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        gap: '12px',
                        padding: '10px 12px',
                        width: '100%',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-tertiary)',
                        fontSize: 'var(--font-sm)',
                        transition: 'all var(--transition-fast)',
                        marginTop: '4px',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-glass)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-tertiary)'; }}
                >
                    {collapsed ? <ChevronRight size={18} /> : <><ChevronLeft size={18} /> Collapse</>}
                </button>
            </div>
        </aside>
    );
}
