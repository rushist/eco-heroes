'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    Plus, Copy, Users, BarChart2, LogOut, Trash2,
    CheckCircle, GraduationCap, Hash, BookOpen, Star, Home
} from 'lucide-react';

// ── Tiny helpers ─────────────────────────────────────────────────────────────
const genCode = () => Math.random().toString(36).substring(2, 8).toUpperCase();

function StatCard({ icon: Icon, label, value, color = 'var(--green-btn)' }) {
    return (
        <div className="admin-stat-card">
            <div className="admin-stat-icon" style={{ background: `${color}18` }}>
                <Icon size={20} color={color} strokeWidth={2} />
            </div>
            <div>
                <div className="admin-stat-value">{value}</div>
                <div className="admin-stat-label">{label}</div>
            </div>
        </div>
    );
}


// ── Main Admin Dashboard ──────────────────────────────────────────────────────
export default function AdminPage() {
    const router = useRouter();
    const [teacher, setTeacher] = useState(null);
    const [classes, setClasses] = useState([]);
    const [activeClass, setActiveClass] = useState(null);
    const [newClassName, setNewClassName] = useState('');
    const [copied, setCopied] = useState('');
    const [tab, setTab] = useState('classes'); // 'classes' | 'students' | 'analytics'

    const loadClasses = () => {
        // TODO: Replace with → GET /api/classes?teacherId=xxx
        const all = JSON.parse(localStorage.getItem('ecoClasses') || '[]');
        setClasses(all);
    };

    // Load persisted admin session — if none, send back to main login
    useEffect(() => {
        const saved = localStorage.getItem('ecoAdminUser');
        if (saved) {
            setTimeout(() => {
                setTeacher(JSON.parse(saved));
                loadClasses();
            }, 0);
        } else {
            router.replace('/');
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const handleLogout = () => {
        localStorage.removeItem('ecoAdminUser');
        localStorage.removeItem('ecoCurrentUser');
        window.location.href = '/';
    };

    const createClass = () => {
        if (!newClassName.trim()) return;
        const code = genCode();
        const newClass = {
            id: Date.now().toString(),
            name: newClassName.trim(),
            code,
            teacherId: teacher.id,
            students: [],
            createdAt: new Date().toISOString(),
        };
        // TODO: Replace with → POST /api/classes  { name, teacherId }  → returns { id, code }
        const updated = [...classes, newClass];
        localStorage.setItem('ecoClasses', JSON.stringify(updated));
        setClasses(updated);
        setNewClassName('');
    };

    const deleteClass = (id) => {
        const updated = classes.filter(c => c.id !== id);
        // TODO: DELETE /api/classes/:id
        localStorage.setItem('ecoClasses', JSON.stringify(updated));
        setClasses(updated);
        if (activeClass?.id === id) setActiveClass(null);
    };

    const copyCode = (code) => {
        navigator.clipboard.writeText(code).then(() => {
            setCopied(code);
            setTimeout(() => setCopied(''), 2000);
        });
    };

    const myClasses = classes.filter(c => c.teacherId === teacher?.id);
    const totalStudents = myClasses.reduce((sum, c) => sum + (c.students?.length ?? 0), 0);
    const topStudent = myClasses
        .flatMap(c => c.students || [])
        .sort((a, b) => b.score - a.score)[0];

    if (!teacher) return null; // redirecting via router.replace

    return (
        <div className="admin-shell">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <div className="admin-logo-ring" style={{ width: 36, height: 36 }}>
                        <GraduationCap size={18} color="var(--green-btn)" strokeWidth={2} />
                    </div>
                    <span>EcoHeroes</span>
                </div>

                <nav className="admin-nav">
                    {[
                        { id: 'classes', Icon: Hash, label: 'My Classes' },
                        { id: 'students', Icon: Users, label: 'Students' },
                        { id: 'analytics', Icon: BarChart2, label: 'Analytics' },
                    ].map(({ id, Icon, label }) => (
                        <button
                            key={id}
                            className={`admin-nav-btn ${tab === id ? 'active' : ''}`}
                            onClick={() => setTab(id)}
                        >
                            <Icon size={16} strokeWidth={2} />
                            {label}
                        </button>
                    ))}
                </nav>

                <button className="admin-logout" onClick={handleLogout}>
                    <LogOut size={15} strokeWidth={2} />
                    Sign Out
                </button>
            </aside>

            {/* Main */}
            <main className="admin-main">
                {/* Header */}
                <div className="admin-topbar">
                    <div>
                        <div className="admin-greeting">Welcome back,</div>
                        <h2 className="admin-title">{teacher.name}</h2>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="admin-avatar-ring">{teacher.name[0].toUpperCase()}</div>
                        <Link href="/" className="admin-home-btn" title="Go to main app">
                            <Home size={15} strokeWidth={2} />
                            <span className="admin-logout-label">Main App</span>
                        </Link>
                        <button className="admin-logout" onClick={handleLogout} title="Sign out" style={{ marginTop: 0 }}>
                            <LogOut size={15} strokeWidth={2} />
                            <span className="admin-logout-label">Sign Out</span>
                        </button>
                    </div>
                </div>

                {/* Stats row */}
                <div className="admin-stats-row">
                    <StatCard icon={Hash} label="Classes" value={myClasses.length} />
                    <StatCard icon={Users} label="Total Students" value={totalStudents} />
                    <StatCard icon={Star} label="Top Score" value={topStudent ? `${topStudent.score} pts` : '—'} color="#f59e0b" />
                    <StatCard icon={BookOpen} label="Activities" value="4 types" color="#6366f1" />
                </div>

                {/* ── Classes Tab ── */}
                {tab === 'classes' && (
                    <div>
                        <div className="admin-section-header">
                            <h3>My Classes</h3>
                        </div>

                        {/* Create class */}
                        <div className="card create-class-card">
                            <h3 style={{ marginBottom: 12 }}>Create a New Class</h3>
                            <div style={{ display: 'flex', gap: 8 }}>
                                <div className="input-group" style={{ flex: 1, margin: 0 }}>
                                    <BookOpen size={15} color="var(--text-muted)" className="input-icon" strokeWidth={2} />
                                    <input
                                        className="auth-input"
                                        placeholder="Class name (e.g. Grade 5A)"
                                        value={newClassName}
                                        onChange={e => setNewClassName(e.target.value)}
                                        onKeyDown={e => e.key === 'Enter' && createClass()}
                                    />
                                </div>
                                <button onClick={createClass} disabled={!newClassName.trim()} style={{ borderRadius: 12, padding: '0 18px', flexShrink: 0 }}>
                                    <Plus size={16} strokeWidth={2.5} />
                                </button>
                            </div>
                            <p style={{ fontSize: '.75rem', color: 'var(--text-muted)', marginTop: 8 }}>
                                A unique join code will be auto-generated. Share it with your students.
                            </p>
                        </div>

                        {/* Class list */}
                        {myClasses.length === 0 ? (
                            <div className="admin-empty">
                                <Hash size={32} color="var(--text-muted)" strokeWidth={1.5} />
                                <p>No classes yet. Create one above!</p>
                            </div>
                        ) : (
                            <div className="class-list">
                                {myClasses.map(cls => (
                                    <div key={cls.id} className="class-card" onClick={() => { setActiveClass(cls); setTab('students'); }}>
                                        <div className="class-card-left">
                                            <div className="class-icon-ring">
                                                <BookOpen size={16} color="var(--green-btn)" strokeWidth={2} />
                                            </div>
                                            <div>
                                                <div className="class-name">{cls.name}</div>
                                                <div className="class-meta">{cls.students?.length ?? 0} students enrolled</div>
                                            </div>
                                        </div>
                                        <div className="class-card-right">
                                            <div className="class-code-badge">
                                                <span>{cls.code}</span>
                                                <button
                                                    className="copy-btn"
                                                    onClick={e => { e.stopPropagation(); copyCode(cls.code); }}
                                                    title="Copy code"
                                                >
                                                    {copied === cls.code
                                                        ? <CheckCircle size={13} color="var(--green-btn)" strokeWidth={2} />
                                                        : <Copy size={13} strokeWidth={2} />
                                                    }
                                                </button>
                                            </div>
                                            <button
                                                className="delete-btn"
                                                onClick={e => { e.stopPropagation(); deleteClass(cls.id); }}
                                                title="Delete class"
                                            >
                                                <Trash2 size={14} strokeWidth={2} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── Students Tab ── */}
                {tab === 'students' && (
                    <div>
                        {/* Class selector */}
                        <div className="admin-section-header">
                            <h3>Students</h3>
                            <select
                                className="class-select"
                                value={activeClass?.id ?? ''}
                                onChange={e => setActiveClass(myClasses.find(c => c.id === e.target.value) ?? null)}
                            >
                                <option value="">All classes</option>
                                {myClasses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>

                        {(() => {
                            const students = activeClass
                                ? (activeClass.students || [])
                                : myClasses.flatMap(c => (c.students || []).map(s => ({ ...s, className: c.name })));
                            const sorted = [...students].sort((a, b) => b.score - a.score);

                            if (sorted.length === 0) return (
                                <div className="admin-empty">
                                    <Users size={32} color="var(--text-muted)" strokeWidth={1.5} />
                                    <p>No students have joined {activeClass ? 'this class' : 'any class'} yet.</p>
                                </div>
                            );

                            return (
                                <div className="student-table">
                                    <div className="student-table-header">
                                        <span>Rank</span><span>Name</span>
                                        {!activeClass && <span>Class</span>}
                                        <span>Eco Points</span>
                                    </div>
                                    {sorted.map((s, i) => (
                                        <div key={i} className="student-row">
                                            <span className="rank-badge" style={{ background: i === 0 ? '#fef3c7' : i === 1 ? '#f1f5f9' : 'transparent', color: i === 0 ? '#92400e' : i === 1 ? '#475569' : 'var(--text-muted)' }}>
                                                {i + 1}
                                            </span>
                                            <span className="student-name">{s.name}</span>
                                            {!activeClass && <span className="student-class">{s.className}</span>}
                                            <span className="student-score">{s.score ?? 0} pts</span>
                                        </div>
                                    ))}
                                </div>
                            );
                        })()}
                    </div>
                )}

                {/* ── Analytics Tab ── */}
                {tab === 'analytics' && (
                    <div>
                        <div className="admin-section-header"><h3>Analytics Overview</h3></div>
                        <div className="analytics-placeholder card">
                            <BarChart2 size={40} color="var(--green-light)" strokeWidth={1.5} />
                            <h3 style={{ marginTop: 12 }}>Charts coming with backend</h3>
                            <p style={{ fontSize: '.85rem', marginTop: 6, maxWidth: 340 }}>
                                Once connected to MongoDB, this tab will show weekly engagement, top performers, class vs class comparisons, and sustainability impact metrics in real time.
                            </p>
                        </div>

                        {/* Current mockups */}
                        <div className="analytics-cards">
                            {myClasses.map(cls => {
                                const students = cls.students || [];
                                const avg = students.length ? Math.round(students.reduce((s, u) => s + (u.score || 0), 0) / students.length) : 0;
                                return (
                                    <div key={cls.id} className="card analytics-class-card">
                                        <div style={{ fontWeight: 700, marginBottom: 4 }}>{cls.name}</div>
                                        <div style={{ fontSize: '.8rem', color: 'var(--text-muted)' }}>{students.length} students · avg {avg} pts</div>
                                        <div className="xp-bar-container" style={{ marginTop: 10 }}>
                                            <div className="xp-bar-fill" style={{ width: `${Math.min(avg / 4, 100)}%` }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
