import { Sprout, Star, Trophy, Globe, Rocket, Medal } from 'lucide-react';

const BADGES = [
    { minScore: 10, Icon: Sprout, label: 'Eco Starter' },
    { minScore: 20, Icon: Star, label: 'Segregation Star' },
    { minScore: 50, Icon: Trophy, label: 'Compost Champion' },
    { minScore: 100, Icon: Globe, label: 'Eco Warrior' },
    { minScore: 200, Icon: Rocket, label: 'Planet Protector' },
];

export default function Badges({ score }) {
    const earned = BADGES.filter(b => score >= b.minScore);
    if (earned.length === 0) return null;

    return (
        <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Medal size={18} color="var(--green-btn)" strokeWidth={2} />
                <h3>Badges Earned</h3>
            </div>
            <div className="badges-grid">
                {earned.map(({ Icon, label }) => (
                    <div key={label} className="badge-chip">
                        <Icon size={15} strokeWidth={2} color="var(--green-btn)" className="badge-icon" />
                        <span>{label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
