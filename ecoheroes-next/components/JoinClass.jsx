'use client';

import { useState } from 'react';
import { Hash, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';

export default function JoinClass({ user, onJoined }) {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleJoin = () => {
        setError('');
        const trimmed = code.trim().toUpperCase();
        if (trimmed.length < 4) { setError('Please enter a valid class code.'); return; }
        setLoading(true);

        // ── Simulated class-code validation ────────────────────────────
        // TODO: Replace with → GET /api/classes?code=XXXX
        //   If found: join student to class, return classId + className
        setTimeout(() => {
            const classes = JSON.parse(localStorage.getItem('ecoClasses') || '[]');
            const found = classes.find(c => c.code === trimmed);

            if (!found) {
                setError('Class not found. Check the code with your teacher.');
                setLoading(false);
                return;
            }

            // Add student to class
            const updatedClasses = classes.map(c =>
                c.code === trimmed
                    ? { ...c, students: [...(c.students || []), { id: user.id, name: user.name, score: 0 }] }
                    : c
            );
            localStorage.setItem('ecoClasses', JSON.stringify(updatedClasses));

            // Update user record with classId
            const allUsers = JSON.parse(localStorage.getItem('ecoUsers') || '[]');
            const updated = allUsers.map(u => u.id === user.id ? { ...u, classId: found.id, className: found.name } : u);
            localStorage.setItem('ecoUsers', JSON.stringify(updated));

            const updatedUser = { ...user, classId: found.id, className: found.name };
            localStorage.setItem('ecoCurrentUser', JSON.stringify(updatedUser));
            onJoined(updatedUser);
            setLoading(false);
        }, 400);
    };

    return (
        <div className="login-wrapper">
            <div className="login-hero" style={{ minHeight: '35vh' }}>
                <div className="login-trees" aria-hidden="true">
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 28, background: 'linear-gradient(180deg,#1a4a20 0%,#0f2a12 100%)', opacity: .9 }} />
                </div>
                <div className="login-title-block">
                    <h1>Join your class</h1>
                    <p>Enter the code your teacher gave you</p>
                </div>
            </div>

            <div className="login-bottom">
                <div style={{ marginBottom: 4 }}>
                    <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>
                        Hi {user.name}! Ask your teacher for the 6-letter class code.
                    </p>
                </div>

                <div className="input-group">
                    <Hash size={16} color="var(--text-muted)" className="input-icon" strokeWidth={2} />
                    <input
                        className="auth-input code-input"
                        placeholder="e.g. ECO101"
                        value={code}
                        onChange={e => setCode(e.target.value.toUpperCase())}
                        onKeyDown={e => e.key === 'Enter' && handleJoin()}
                        maxLength={10}
                        style={{ textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700 }}
                    />
                </div>

                {error && (
                    <div className="auth-error">
                        <AlertCircle size={14} strokeWidth={2} /> {error}
                    </div>
                )}

                <button className="login-cta" onClick={handleJoin} disabled={loading || !code.trim()}>
                    {loading ? 'Checking…' : 'Join Class'}
                    {!loading && <ArrowRight size={15} strokeWidth={2} style={{ marginLeft: 6 }} />}
                </button>

                <button
                    onClick={() => onJoined({ ...user, classId: null, className: null })}
                    style={{ background: 'none', boxShadow: 'none', color: 'var(--text-muted)', fontSize: '.82rem', padding: '8px 0' }}
                >
                    Skip for now
                </button>
            </div>
        </div>
    );
}
