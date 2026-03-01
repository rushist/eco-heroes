'use client';

const AVATARS = [
    { id: 'astronaut', emoji: '🧑‍🚀', label: 'Space Eco Hero' },
    { id: 'scientist', emoji: '🧑‍🔬', label: 'Earth Scientist' },
    { id: 'farmer', emoji: '🧑‍🌾', label: 'Green Farmer' },
    { id: 'artist', emoji: '🧑‍🎨', label: 'Eco Artist' },
    { id: 'robot', emoji: '🤖', label: 'RecycleBot' },
    { id: 'superhero', emoji: '🦸', label: 'EcoHero' },
];

export { AVATARS };

export default function AvatarSelector({ selected, onSelect }) {
    return (
        <div>
            <p style={{ opacity: 0.7, fontSize: '0.9rem', marginBottom: 16 }}>
                Pick your EcoHero character
            </p>
            <div className="avatar-grid">
                {AVATARS.map((av) => (
                    <button
                        key={av.id}
                        className={`avatar-btn ${selected === av.id ? 'selected' : ''}`}
                        onClick={() => onSelect(av.id)}
                        title={av.label}
                    >
                        <span className="avatar-emoji">{av.emoji}</span>
                        <span className="avatar-label">{av.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
