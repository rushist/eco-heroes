'use client';

import { useMemo } from 'react';
import { TreePine, Sunset, Sun, Star, Leaf, Sprout, Trees, Wind, Mountain, Globe } from 'lucide-react';

const PLANTS = [
    { id: 'seed', Icon: Sprout, name: 'Tiny Seed', pts: 0 },
    { id: 'sprout', Icon: Leaf, name: 'Green Sprout', pts: 20 },
    { id: 'flower', Icon: Sunset, name: 'Wild Flower', pts: 50 },
    { id: 'sunflower', Icon: Sun, name: 'Sunflower', pts: 80 },
    { id: 'tree', Icon: Trees, name: 'Oak Tree', pts: 120 },
    { id: 'pine', Icon: TreePine, name: 'Pine Tree', pts: 160 },
    { id: 'palm', Icon: Wind, name: 'Tropical Tree', pts: 200 },
    { id: 'cactus', Icon: Mountain, name: 'Mountain Pine', pts: 250 },
    { id: 'earth', Icon: Globe, name: 'Planet Guardian', pts: 320 },
    { id: 'star', Icon: Star, name: 'Eco Star', pts: 400 },
];

export default function VirtualGarden({ score }) {
    const unlocked = useMemo(() => PLANTS.filter(p => score >= p.pts), [score]);
    const nextPlant = PLANTS.find(p => score < p.pts);
    const prevPts = nextPlant ? (PLANTS[PLANTS.indexOf(nextPlant) - 1]?.pts ?? 0) : 400;
    const ptsToNext = nextPlant ? nextPlant.pts - score : 0;
    const progressPct = nextPlant
        ? ((score - prevPts) / (nextPlant.pts - prevPts)) * 100
        : 100;

    return (
        <div>
            {/* Garden visual */}
            <div className="card garden-hero">
                <div className="garden-sky">
                    <div className="garden-stars-row">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={10} fill="rgba(255,255,255,.6)" color="rgba(255,255,255,.6)" />
                        ))}
                    </div>
                    <Sun size={28} color="#fbbf24" strokeWidth={1.8} className="garden-sun" />
                </div>
                <div className="garden-ground">
                    {unlocked.map((plant, i) => (
                        <div
                            key={plant.id}
                            className="garden-plant"
                            style={{ animationDelay: `${i * 0.12}s` }}
                            title={`${plant.name} — unlocked at ${plant.pts} pts`}
                        >
                            <plant.Icon
                                size={Math.min(24 + i * 4, 48)}
                                color="#fff"
                                strokeWidth={1.5}
                            />
                        </div>
                    ))}
                    {PLANTS.filter(p => score < p.pts).map(plant => (
                        <div key={`locked-${plant.id}`} className="garden-plant locked" title={`Unlock at ${plant.pts} pts`}>
                            <plant.Icon size={20} color="rgba(255,255,255,.3)" strokeWidth={1.5} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Progress */}
            <div className="card" style={{ marginTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3>Your Eco Garden</h3>
                        <p style={{ fontSize: '.82rem', marginTop: 3 }}>
                            {unlocked.length} / {PLANTS.length} plants unlocked
                        </p>
                    </div>
                    <div className="stat-chip">{score} pts</div>
                </div>

                {nextPlant && (
                    <div style={{ marginTop: 12 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontSize: '.82rem', color: 'var(--text-secondary)' }}>
                            <nextPlant.Icon size={14} color="var(--green-btn)" strokeWidth={2} />
                            Next: <strong>{nextPlant.name}</strong> in {ptsToNext} more pts
                        </div>
                        <div className="xp-bar-container">
                            <div className="xp-bar-fill" style={{ width: `${progressPct}%`, background: 'linear-gradient(90deg,#a8edea,#6dbe8a)' }} />
                        </div>
                    </div>
                )}
                {!nextPlant && (
                    <p style={{ marginTop: 10, color: 'var(--green-btn)', fontWeight: 700, fontSize: '.9rem' }}>
                        You have unlocked every plant — true Planet Guardian!
                    </p>
                )}
            </div>

            {/* Collection grid */}
            <div className="card" style={{ marginTop: 12 }}>
                <h3 style={{ marginBottom: 12 }}>Plant Collection</h3>
                <div className="plant-collection">
                    {PLANTS.map(plant => {
                        const isUnlocked = score >= plant.pts;
                        return (
                            <div key={plant.id} className={`plant-card ${isUnlocked ? 'unlocked' : 'locked-card'}`}>
                                <plant.Icon
                                    size={22}
                                    color={isUnlocked ? 'var(--green-btn)' : 'var(--text-muted)'}
                                    strokeWidth={1.8}
                                />
                                <span className="plant-name">{plant.name}</span>
                                <span className="plant-pts">{plant.pts} pts</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
