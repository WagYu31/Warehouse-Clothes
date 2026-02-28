import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Box, ArrowRight, Store, Globe } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState('admin');

    const handleSubmit = (e) => {
        e.preventDefault();
        // In production, this would authenticate against a backend
        if (role === 'customer') {
            window.location.href = '/store';
        } else {
            window.location.href = '/';
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            background: 'var(--bg-primary)',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Animated background */}
            <div style={{
                position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0,
            }}>
                <div style={{
                    position: 'absolute', width: 600, height: 600, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
                    top: '-200px', right: '-100px',
                }} />
                <div style={{
                    position: 'absolute', width: 500, height: 500, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
                    bottom: '-150px', left: '-100px',
                }} />
                <div style={{
                    position: 'absolute', width: 300, height: 300, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)',
                    top: '40%', left: '30%',
                }} />
            </div>

            {/* Left Panel — Branding */}
            <div style={{
                flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
                padding: '60px 80px', position: 'relative', zIndex: 1,
            }}>
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 14, marginBottom: 48,
                }}>
                    <div style={{
                        width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                        background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <Box size={26} color="white" />
                    </div>
                    <div>
                        <div style={{ fontSize: 'var(--font-xl)', fontWeight: 800, letterSpacing: '-0.03em' }}>WAREHOUSE</div>
                        <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Management System</div>
                    </div>
                </div>

                <h1 style={{
                    fontSize: '3.5rem', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.04em',
                    marginBottom: 20,
                }}>
                    <span style={{ background: 'linear-gradient(135deg, var(--text-primary), var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                        Manage Your<br />Retail Empire
                    </span>
                </h1>
                <p style={{ fontSize: 'var(--font-lg)', color: 'var(--text-secondary)', maxWidth: 440, lineHeight: 1.7 }}>
                    End-to-end warehouse management, inventory tracking, supply chain optimization, and retail POS — all in one platform.
                </p>

                <div style={{ display: 'flex', gap: 32, marginTop: 48 }}>
                    {[
                        { value: '2,847', label: 'SKUs Managed' },
                        { value: '99.2%', label: 'Order Accuracy' },
                        { value: '5+', label: 'Stores Connected' },
                    ].map((s, i) => (
                        <div key={i}>
                            <div style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, color: 'var(--accent-blue-light)' }}>{s.value}</div>
                            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginTop: 2 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel — Login Form */}
            <div style={{
                width: 520, display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '40px', position: 'relative', zIndex: 1,
            }}>
                <div style={{
                    width: '100%', maxWidth: 420,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-secondary)',
                    borderRadius: 'var(--radius-xl)',
                    padding: '40px 36px',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    boxShadow: 'var(--shadow-xl)',
                }}>
                    <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 6 }}>Welcome back</h2>
                    <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginBottom: 28 }}>
                        Sign in to your account to continue
                    </p>

                    {/* Role Selector */}
                    <div style={{
                        display: 'flex', gap: 8, marginBottom: 24,
                        background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)',
                        padding: 4, border: '1px solid var(--border-secondary)',
                    }}>
                        {[
                            { key: 'admin', label: 'Admin', icon: Store },
                            { key: 'customer', label: 'Customer', icon: Globe },
                        ].map(r => {
                            const Icon = r.icon;
                            return (
                                <button key={r.key} onClick={() => setRole(r.key)} style={{
                                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    gap: 6, padding: '10px', borderRadius: 'var(--radius-sm)',
                                    fontSize: 'var(--font-sm)', fontWeight: 600,
                                    background: role === r.key ? 'var(--accent-blue)' : 'transparent',
                                    color: role === r.key ? 'white' : 'var(--text-secondary)',
                                    transition: 'all var(--transition-fast)',
                                }}>
                                    <Icon size={15} /> {r.label}
                                </button>
                            );
                        })}
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: 18 }}>
                            <label style={{
                                display: 'block', fontSize: 'var(--font-xs)', fontWeight: 600,
                                color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em',
                            }}>Email Address</label>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 10,
                                background: 'var(--bg-glass)', border: '1px solid var(--border-secondary)',
                                borderRadius: 'var(--radius-md)', padding: '0 14px',
                                transition: 'all var(--transition-fast)',
                            }}>
                                <Mail size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                                <input
                                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                                    placeholder={role === 'customer' ? 'customer@email.com' : 'admin@warehouse.id'}
                                    style={{
                                        flex: 1, padding: '12px 0', background: 'none', border: 'none',
                                        color: 'var(--text-primary)', fontSize: 'var(--font-sm)', outline: 'none',
                                    }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: 24 }}>
                            <label style={{
                                display: 'block', fontSize: 'var(--font-xs)', fontWeight: 600,
                                color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em',
                            }}>Password</label>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 10,
                                background: 'var(--bg-glass)', border: '1px solid var(--border-secondary)',
                                borderRadius: 'var(--radius-md)', padding: '0 14px',
                            }}>
                                <Lock size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                                <input
                                    type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    style={{
                                        flex: 1, padding: '12px 0', background: 'none', border: 'none',
                                        color: 'var(--text-primary)', fontSize: 'var(--font-sm)', outline: 'none',
                                    }}
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    style={{ color: 'var(--text-tertiary)', padding: 4, display: 'flex' }}>
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                                <input type="checkbox" style={{ accentColor: 'var(--accent-blue)' }} />
                                Remember me
                            </label>
                            <a href="#" style={{ fontSize: 'var(--font-sm)', color: 'var(--accent-blue-light)', fontWeight: 500 }}>
                                Forgot password?
                            </a>
                        </div>

                        <button type="submit" style={{
                            width: '100%', padding: '14px', borderRadius: 'var(--radius-md)',
                            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-blue-dark))',
                            color: 'white', fontSize: 'var(--font-md)', fontWeight: 700, border: 'none', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                            boxShadow: 'var(--shadow-md), var(--shadow-glow-blue)',
                            transition: 'all var(--transition-fast)',
                        }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            Sign In <ArrowRight size={18} />
                        </button>
                    </form>

                    <div style={{
                        textAlign: 'center', marginTop: 24,
                        fontSize: 'var(--font-sm)', color: 'var(--text-secondary)',
                    }}>
                        Don't have an account?{' '}
                        <Link to="/register" style={{ color: 'var(--accent-blue-light)', fontWeight: 600 }}>
                            Sign up
                        </Link>
                    </div>

                    {role === 'customer' && (
                        <div style={{
                            textAlign: 'center', marginTop: 12,
                            fontSize: 'var(--font-sm)', color: 'var(--text-secondary)',
                        }}>
                            or{' '}
                            <Link to="/store" style={{ color: 'var(--accent-blue-light)', fontWeight: 600 }}>
                                Browse as Guest →
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
