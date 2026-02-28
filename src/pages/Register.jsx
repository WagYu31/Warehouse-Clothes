import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, Box, ArrowRight, Phone, MapPin } from 'lucide-react';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', address: '', password: '', confirmPassword: '',
    });

    const update = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        window.location.href = '/store';
    };

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden',
            padding: '40px 20px',
        }}>
            {/* Animated background */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
                <div style={{
                    position: 'absolute', width: 500, height: 500, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
                    top: '-100px', left: '-100px',
                }} />
                <div style={{
                    position: 'absolute', width: 400, height: 400, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
                    bottom: '-100px', right: '-100px',
                }} />
            </div>

            <div style={{
                width: '100%', maxWidth: 500,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-secondary)',
                borderRadius: 'var(--radius-xl)',
                padding: '40px 36px',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: 'var(--shadow-xl)',
                position: 'relative', zIndex: 1,
            }}>
                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
                    <div style={{
                        width: 40, height: 40, borderRadius: 'var(--radius-md)',
                        background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <Box size={22} color="white" />
                    </div>
                    <div>
                        <div style={{ fontSize: 'var(--font-lg)', fontWeight: 800, letterSpacing: '-0.03em' }}>WAREHOUSE</div>
                        <div style={{ fontSize: 10, color: 'var(--text-tertiary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Management System</div>
                    </div>
                </div>

                <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 6 }}>Create Account</h2>
                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginBottom: 28 }}>
                    Sign up to start shopping or manage your store
                </p>

                <form onSubmit={handleSubmit}>
                    {/* Full Name */}
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            Full Name
                        </label>
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 10,
                            background: 'var(--bg-glass)', border: '1px solid var(--border-secondary)',
                            borderRadius: 'var(--radius-md)', padding: '0 14px',
                        }}>
                            <User size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                            <input value={formData.name} onChange={e => update('name', e.target.value)}
                                placeholder="Enter your full name"
                                style={{ flex: 1, padding: '12px 0', background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: 'var(--font-sm)', outline: 'none' }}
                            />
                        </div>
                    </div>

                    {/* Email & Phone */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                        <div>
                            <label style={{ display: 'block', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                Email
                            </label>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 10,
                                background: 'var(--bg-glass)', border: '1px solid var(--border-secondary)',
                                borderRadius: 'var(--radius-md)', padding: '0 14px',
                            }}>
                                <Mail size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                                <input value={formData.email} onChange={e => update('email', e.target.value)}
                                    type="email" placeholder="you@email.com"
                                    style={{ flex: 1, padding: '12px 0', background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: 'var(--font-sm)', outline: 'none' }}
                                />
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                Phone
                            </label>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 10,
                                background: 'var(--bg-glass)', border: '1px solid var(--border-secondary)',
                                borderRadius: 'var(--radius-md)', padding: '0 14px',
                            }}>
                                <Phone size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                                <input value={formData.phone} onChange={e => update('phone', e.target.value)}
                                    placeholder="+62 xxx-xxxx"
                                    style={{ flex: 1, padding: '12px 0', background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: 'var(--font-sm)', outline: 'none' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Address */}
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            Shipping Address
                        </label>
                        <div style={{
                            display: 'flex', alignItems: 'flex-start', gap: 10,
                            background: 'var(--bg-glass)', border: '1px solid var(--border-secondary)',
                            borderRadius: 'var(--radius-md)', padding: '0 14px',
                        }}>
                            <MapPin size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0, marginTop: 13 }} />
                            <textarea value={formData.address} onChange={e => update('address', e.target.value)}
                                placeholder="Enter your full address..."
                                rows={2}
                                style={{ flex: 1, padding: '12px 0', background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: 'var(--font-sm)', outline: 'none', resize: 'none', fontFamily: 'inherit' }}
                            />
                        </div>
                    </div>

                    {/* Passwords */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
                        <div>
                            <label style={{ display: 'block', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                Password
                            </label>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 10,
                                background: 'var(--bg-glass)', border: '1px solid var(--border-secondary)',
                                borderRadius: 'var(--radius-md)', padding: '0 14px',
                            }}>
                                <Lock size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                                <input type={showPassword ? 'text' : 'password'} value={formData.password}
                                    onChange={e => update('password', e.target.value)} placeholder="Min 8 chars"
                                    style={{ flex: 1, padding: '12px 0', background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: 'var(--font-sm)', outline: 'none' }}
                                />
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                Confirm Password
                            </label>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 10,
                                background: 'var(--bg-glass)', border: '1px solid var(--border-secondary)',
                                borderRadius: 'var(--radius-md)', padding: '0 14px',
                            }}>
                                <Lock size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                                <input type={showPassword ? 'text' : 'password'} value={formData.confirmPassword}
                                    onChange={e => update('confirmPassword', e.target.value)} placeholder="Repeat"
                                    style={{ flex: 1, padding: '12px 0', background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: 'var(--font-sm)', outline: 'none' }}
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    style={{ color: 'var(--text-tertiary)', padding: 4, display: 'flex' }}>
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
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
                        Create Account <ArrowRight size={18} />
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: 20, fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: 'var(--accent-blue-light)', fontWeight: 600 }}>Sign in</Link>
                </div>
            </div>
        </div>
    );
}
