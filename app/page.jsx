'use client';

import { useState, useEffect } from 'react';
import { Gamepad2, BookOpen, Leaf, Trophy, LogOut } from 'lucide-react';
import AuthForm from '@/components/AuthForm';
import JoinClass from '@/components/JoinClass';
import AvatarSelector, { AVATARS } from '@/components/AvatarSelector';
import SortingGame from '@/components/SortingGame';
import Badges from '@/components/Badges';
import Leaderboard from '@/components/Leaderboard';
import LearningHub from '@/components/LearningHub';
import VirtualGarden from '@/components/VirtualGarden';
import Activities from '@/components/Activities';

const TABS = [
    { id: 'game', Icon: Gamepad2, label: 'Game' },
    { id: 'learn', Icon: BookOpen, label: 'Learn' },
    { id: 'garden', Icon: Leaf, label: 'Garden' },
    { id: 'activities', Icon: Trophy, label: 'Activities' },
];

// step: 'auth' | 'joinClass' | 'avatar' | 'app'
export default function Home() {
    const [step, setStep] = useState('loading');
    const [user, setUser] = useState(null);
    const [avatar, setAvatar] = useState('astronaut');
    const [score, setScore] = useState(0);
    const [students, setStudents] = useState([]);
    const [activeTab, setActiveTab] = useState('game');

    // ── Boot: restore session ─────────────────────────────────────────
    useEffect(() => {
        const saved = localStorage.getItem('ecoCurrentUser');
        const lb = localStorage.getItem('ecoLeaderboard');

        // Use a timeout to push setState calls to the next tick
        setTimeout(() => {
            if (lb) setStudents(JSON.parse(lb));

            if (saved) {
                const u = JSON.parse(saved);
                setUser(u);
                setAvatar(u.avatar || 'astronaut');
                setScore(Number(localStorage.getItem('ecoScore') || 0));
                // Teachers go to admin panel (redirect handled by /admin page)
                if (u.role === 'teacher') { window.location.href = '/admin'; return; }
                setStep(u.classId !== undefined ? 'app' : 'joinClass');
            } else {
                setStep('auth');
            }
        }, 0);
    }, []);

    // ── Persist leaderboard ───────────────────────────────────────────
    useEffect(() => {
        localStorage.setItem('ecoLeaderboard', JSON.stringify(students));
    }, [students]);

    // ── Sync score to leaderboard ─────────────────────────────────────
    useEffect(() => {
        if (!user) return;

        setTimeout(() => {
            localStorage.setItem('ecoScore', String(score));
            setStudents(prev => {
                const updated = [...prev];
                const existing = updated.find(s => s.id === user.id);
                if (existing) { existing.score = score; existing.avatar = avatar; }
                else updated.push({ id: user.id, name: user.name, score, avatar });
                return updated.sort((a, b) => b.score - a.score);
            });
        }, 0);
    }, [score, user, avatar]);

    // ── Handlers ─────────────────────────────────────────────────────
    const handleAuth = (u) => {
        setUser(u);
        if (u.role === 'teacher') {
            // Set both keys so /admin page finds the session
            localStorage.setItem('ecoAdminUser', JSON.stringify(u));
            window.location.href = '/admin';
            return;
        }
        setStep('joinClass');
    };

    const handleJoined = (u) => {
        setUser(u);
        // Check if avatar already chosen
        const allUsers = JSON.parse(localStorage.getItem('ecoUsers') || '[]');
        const full = allUsers.find(x => x.id === u.id);
        setStep(full?.avatar ? 'app' : 'avatar');
        if (full?.avatar) setAvatar(full.avatar);
    };

    const handleAvatarDone = () => {
        const allUsers = JSON.parse(localStorage.getItem('ecoUsers') || '[]');
        const updated = allUsers.map(u => u.id === user.id ? { ...u, avatar } : u);
        localStorage.setItem('ecoUsers', JSON.stringify(updated));
        const updatedUser = { ...user, avatar };
        localStorage.setItem('ecoCurrentUser', JSON.stringify(updatedUser));
        setUser(updatedUser);
        setStep('app');
    };

    const handleLogout = () => {
        localStorage.removeItem('ecoCurrentUser');
        localStorage.removeItem('ecoScore');
        setUser(null); setScore(0); setStep('auth');
    };

    // ── Render ────────────────────────────────────────────────────────
    if (step === 'loading') return <div className="splash-loading"><Leaf size={36} color="var(--green-btn)" strokeWidth={1.8} /></div>;
    if (step === 'auth') return <AuthForm onSuccess={handleAuth} />;
    if (step === 'joinClass') return <JoinClass user={user} onJoined={handleJoined} />;

    if (step === 'avatar') {
        return (
            <div className="login-wrapper">
                <div className="app-header" style={{ flexShrink: 0 }}>
                    <div style={{ fontWeight: 700 }}>Almost there, {user?.name}!</div>
                    <div style={{ fontSize: '.82rem', color: 'var(--text-muted)' }}>Pick your hero</div>
                </div>
                <div className="avatar-step">
                    <div>
                        <h2>Choose your EcoHero</h2>
                        <p style={{ marginTop: 4, fontSize: '.85rem' }}>Appears on the class leaderboard</p>
                    </div>
                    <AvatarSelector selected={avatar} onSelect={setAvatar} />
                    <button className="login-cta" onClick={handleAvatarDone}>
                        {AVATARS.find(a => a.id === avatar)?.emoji} Start playing!
                    </button>
                </div>
            </div>
        );
    }

    const avatarEmoji = AVATARS.find(a => a.id === (user?.avatar || avatar))?.emoji ?? '?';

    return (
        <div className="app-shell">
            <header className="app-header">
                <div className="header-left">
                    <div className="header-avatar">{avatarEmoji}</div>
                    <div>
                        <div className="header-greeting">
                            {user?.className ? `Class: ${user.className}` : 'No class yet'}
                        </div>
                        <div className="header-name">{user?.name}</div>
                    </div>
                </div>
                <div className="header-actions">
                    <div className="header-score-chip">{score} pts</div>
                    <button className="icon-btn" onClick={handleLogout} title="Log out" aria-label="Log out">
                        <LogOut size={17} strokeWidth={2} color="var(--text-secondary)" />
                    </button>
                </div>
            </header>

            <main className="app-content">
                {activeTab === 'game' && (
                    <div className="tab-page">
                        <div className="score-hero">
                            <div>
                                <div className="score-label">Eco Points</div>
                                <div className="score-value">{score}</div>
                            </div>
                            <div className="stat-chip">Level {Math.floor(score / 50) + 1}</div>
                        </div>
                        <SortingGame score={score} setScore={setScore} />
                        <Badges score={score} />
                        <Leaderboard students={students} />
                    </div>
                )}
                {activeTab === 'learn' && (
                    <div className="tab-page">
                        <LearningHub score={score} setScore={setScore} />
                    </div>
                )}
                {activeTab === 'garden' && (
                    <div className="tab-page">
                        <VirtualGarden score={score} />
                    </div>
                )}
                {activeTab === 'activities' && (
                    <div className="tab-page">
                        <Activities score={score} setScore={setScore} />
                    </div>
                )}
            </main>

            <nav className="bottom-nav">
                {TABS.map(({ id, Icon, label }) => (
                    <button
                        key={id}
                        className={`bottom-nav-btn ${activeTab === id ? 'active' : ''}`}
                        onClick={() => setActiveTab(id)}
                        aria-label={label}
                    >
                        <Icon size={22} strokeWidth={activeTab === id ? 2.2 : 1.8} className="nav-icon" />
                        <span className="nav-label">{label}</span>
                    </button>
                ))}
            </nav>
        </div>
    );
}
