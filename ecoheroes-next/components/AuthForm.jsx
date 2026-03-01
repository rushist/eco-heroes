'use client';

import { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, GraduationCap, BookOpen, ArrowRight, AlertCircle } from 'lucide-react';

export default function AuthForm({ onSuccess }) {
    const [mode, setMode] = useState('login'); // 'login' | 'signup'
    const [role, setRole] = useState('student'); // 'student' | 'teacher'
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const validate = () => {
        if (mode === 'signup' && !name.trim()) return 'Please enter your name.';
        if (!email.includes('@')) return 'Please enter a valid email.';
        if (password.length < 6) return 'Password must be at least 6 characters.';
        return null;
    };

    const handleSubmit = () => {
        setError('');
        const err = validate();
        if (err) { setError(err); return; }
        setLoading(true);

        // ── Simulated auth via localStorage ─────────────────────────────
        // TODO: Replace with real API call → POST /api/auth/login or /api/auth/signup
        setTimeout(() => {
            const allUsers = JSON.parse(localStorage.getItem('ecoUsers') || '[]');

            if (mode === 'signup') {
                const exists = allUsers.find(u => u.email === email);
                if (exists) { setError('An account with this email already exists.'); setLoading(false); return; }
                const newUser = { id: Date.now().toString(), name: name.trim(), email, password, role };
                allUsers.push(newUser);
                localStorage.setItem('ecoUsers', JSON.stringify(allUsers));
                localStorage.setItem('ecoCurrentUser', JSON.stringify(newUser));
                onSuccess(newUser);
            } else {
                const user = allUsers.find(u => u.email === email && u.password === password);
                if (!user) { setError('Incorrect email or password.'); setLoading(false); return; }
                localStorage.setItem('ecoCurrentUser', JSON.stringify(user));
                onSuccess(user);
            }
            setLoading(false);
        }, 400);
    };

    return (
        <div className="login-wrapper">
            <div className="login-hero">
                {/* Tree illustration */}
                <div className="login-trees" aria-hidden="true">
                    <div style={{ position: 'absolute', bottom: 0, left: '6%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: 0, height: 0, borderLeft: '38px solid transparent', borderRight: '38px solid transparent', borderBottom: '90px solid #1a4a25', marginBottom: -2 }} />
                        <div style={{ width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderBottom: '70px solid #1f5c2d', marginBottom: -2, marginTop: -30 }} />
                        <div style={{ width: 14, height: 40, background: '#12300f', borderRadius: 2 }} />
                    </div>
                    <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderBottom: '55px solid #3a7050', marginBottom: -2 }} />
                        <div style={{ width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderBottom: '65px solid #2d5a3d', marginBottom: -2, marginTop: -22 }} />
                        <div style={{ width: 0, height: 0, borderLeft: '38px solid transparent', borderRight: '38px solid transparent', borderBottom: '75px solid #1f4a2f', marginBottom: -2, marginTop: -28 }} />
                        <div style={{ width: 12, height: 46, background: '#12300f', borderRadius: 2 }} />
                    </div>
                    <div style={{ position: 'absolute', bottom: 0, right: '8%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: 0, height: 0, borderLeft: '32px solid transparent', borderRight: '32px solid transparent', borderBottom: '78px solid #245033', marginBottom: -2 }} />
                        <div style={{ width: 11, height: 36, background: '#12300f', borderRadius: 2 }} />
                    </div>
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 28, background: 'linear-gradient(180deg,#1a4a20 0%,#0f2a12 100%)', opacity: .9 }} />
                </div>
                <div className="login-title-block">
                    <h1>EcoHeroes</h1>
                    <p>The gamified sustainability platform for schools</p>
                </div>
            </div>

            <div className="login-bottom">
                {/* Role picker */}
                <div className="role-picker">
                    <button
                        className={`role-btn ${role === 'student' ? 'active' : ''}`}
                        onClick={() => setRole('student')}
                    >
                        <BookOpen size={15} strokeWidth={2} />
                        Student
                    </button>
                    <button
                        className={`role-btn ${role === 'teacher' ? 'active' : ''}`}
                        onClick={() => setRole('teacher')}
                    >
                        <GraduationCap size={15} strokeWidth={2} />
                        Teacher
                    </button>
                </div>

                {/* Mode toggle */}
                <div className="auth-toggle">
                    <button className={`toggle-btn ${mode === 'login' ? 'active' : ''}`} onClick={() => { setMode('login'); setError(''); }}>Log In</button>
                    <button className={`toggle-btn ${mode === 'signup' ? 'active' : ''}`} onClick={() => { setMode('signup'); setError(''); }}>Sign Up</button>
                </div>

                {/* Fields */}
                {mode === 'signup' && (
                    <div className="input-group">
                        <User size={16} color="var(--text-muted)" className="input-icon" strokeWidth={2} />
                        <input
                            className="auth-input"
                            placeholder="Full name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                    </div>
                )}

                <div className="input-group">
                    <Mail size={16} color="var(--text-muted)" className="input-icon" strokeWidth={2} />
                    <input
                        className="auth-input"
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        autoComplete="email"
                    />
                </div>

                <div className="input-group">
                    <Lock size={16} color="var(--text-muted)" className="input-icon" strokeWidth={2} />
                    <input
                        className="auth-input"
                        type={showPass ? 'text' : 'password'}
                        placeholder="Password (min. 6 chars)"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                    />
                    <button className="pass-toggle" onClick={() => setShowPass(p => !p)} type="button">
                        {showPass ? <EyeOff size={15} strokeWidth={2} /> : <Eye size={15} strokeWidth={2} />}
                    </button>
                </div>

                {error && (
                    <div className="auth-error">
                        <AlertCircle size={14} strokeWidth={2} />
                        {error}
                    </div>
                )}

                <button className="login-cta" onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Please wait…' : mode === 'login' ? 'Log In' : 'Create Account'}
                    {!loading && <ArrowRight size={15} strokeWidth={2} style={{ marginLeft: 6 }} />}
                </button>
            </div>
        </div>
    );
}
