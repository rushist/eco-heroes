import { AVATARS } from './AvatarSelector';
import { Trophy } from 'lucide-react';

const RANK_STYLES = [
    { bg: '#fef3c7', color: '#92400e', label: '1' },
    { bg: '#f1f5f9', color: '#475569', label: '2' },
    { bg: '#fef3c7', color: '#78350f', label: '3' },
];

export default function Leaderboard({ students }) {
    if (!students || students.length === 0) {
        return (
            <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <Trophy size={18} color="var(--green-btn)" strokeWidth={2} />
                    <h3>Class Leaderboard</h3>
                </div>
                <p style={{ fontSize: '.88rem', color: 'var(--text-muted)' }}>
                    No scores yet — start playing!
                </p>
            </div>
        );
    }

    return (
        <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Trophy size={18} color="var(--green-btn)" strokeWidth={2} />
                <h3>Class Leaderboard</h3>
            </div>
            <div className="leaderboard-list">
                {students.map((student, index) => {
                    const avatarEmoji = AVATARS.find(a => a.id === student.avatar)?.emoji ?? '?';
                    const rs = RANK_STYLES[index] ?? null;
                    return (
                        <div key={index} className="leaderboard-row">
                            <div
                                className="leaderboard-rank"
                                style={rs ? { background: rs.bg, color: rs.color, borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.75rem', fontWeight: 800, flexShrink: 0 } : { color: 'var(--text-muted)', fontWeight: 700, fontSize: '.82rem', flexShrink: 0, width: 28, textAlign: 'center' }}
                            >
                                {index + 1}
                            </div>
                            <span className="leaderboard-avatar">{avatarEmoji}</span>
                            <span className="leaderboard-name">{student.name}</span>
                            <span className="leaderboard-score">{student.score} pts</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
