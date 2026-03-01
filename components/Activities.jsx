'use client';

import { useState, useEffect } from 'react';
import {
    UtensilsCrossed, Droplets, Ban, Coffee, Apple, Leaf,
    Wrench, Recycle, Layers, Newspaper, ChevronLeft, CheckCircle,
    Package, ArrowRight
} from 'lucide-react';

const LUNCH_HABITS = [
    { id: 'reusable_box', Icon: UtensilsCrossed, label: 'Used a reusable lunch box' },
    { id: 'reusable_bottle', Icon: Droplets, label: 'Brought a reusable water bottle' },
    { id: 'no_plastic_bag', Icon: Ban, label: 'No single-use plastic bag' },
    { id: 'no_straw', Icon: Coffee, label: 'Refused a plastic straw' },
    { id: 'finished_food', Icon: Apple, label: 'Finished all my food (no waste)' },
    { id: 'compost', Icon: Leaf, label: 'Put food scraps in compost' },
];

const DIY_PROJECTS = [
    {
        Icon: Package,
        title: 'Bottle Planter',
        difficulty: 'Easy',
        time: '20 min',
        materials: ['Plastic bottle', 'Soil', 'Seeds or small plant', 'Scissors', 'Paint (optional)'],
        steps: [
            'Clean and dry an empty plastic bottle.',
            'Cut the bottle in half with scissors (ask an adult).',
            'Poke 3–4 small holes in the bottom half for drainage.',
            'Fill with soil and plant your seeds or seedling.',
            'Decorate with paint or markers.',
            'Place in a sunny spot and water every 2 days.',
        ],
    },
    {
        Icon: Recycle,
        title: 'Paper Recycling Craft',
        difficulty: 'Medium',
        time: '45 min',
        materials: ['Old newspapers', 'Water', 'Blender', 'Flat mesh screen', 'Sponge'],
        steps: [
            'Tear old paper into tiny pieces and soak for 1 hour.',
            'Blend soaked paper and water into a smooth pulp.',
            'Pour the pulp onto a flat mesh screen evenly.',
            'Press gently with a sponge to remove excess water.',
            'Let it dry in the sun for a few hours.',
            'Peel off your new recycled paper sheet!',
        ],
    },
    {
        Icon: Layers,
        title: 'Compost Jar',
        difficulty: 'Easy',
        time: '15 min',
        materials: ['Glass jar with lid', 'Soil', 'Dry leaves', 'Food scraps', 'Small stick'],
        steps: [
            'Add a layer of dry leaves at the bottom of the jar.',
            'Add a thin layer of soil on top.',
            'Place your food scraps in the middle.',
            'Cover with more soil and a few leaves.',
            'Poke air holes in the lid with a nail.',
            'Stir every 2–3 days and watch it become compost in 4–6 weeks!',
        ],
    },
    {
        Icon: Newspaper,
        title: 'Newspaper Gift Wrap',
        difficulty: 'Easy',
        time: '10 min',
        materials: ['Old newspapers or magazines', 'Tape', 'Natural twine', 'Stamps or paint'],
        steps: [
            'Choose colourful newspaper or magazine pages.',
            'Wrap your gift just like normal wrapping paper.',
            'Secure with tape, then tie with natural twine.',
            'Stamp eco-friendly patterns with a potato stamp.',
            'Add a handwritten tag from scrap paper.',
            'Gift and zero waste!',
        ],
    },
];

export default function Activities({ score, setScore }) {
    const todayKey = new Date().toISOString().split('T')[0];
    const storageKey = `ecoLunch_${todayKey}`;

    const [checked, setChecked] = useState({});
    const [pointsGiven, setPointsGiven] = useState(false);
    const [activeProject, setActiveProject] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
            setTimeout(() => {
                const data = JSON.parse(saved);
                setChecked(data.checked || {});
                setPointsGiven(data.pointsGiven || false);
            }, 0);
        }
    }, [storageKey]);

    const persist = (c, pg) => localStorage.setItem(storageKey, JSON.stringify({ checked: c, pointsGiven: pg }));

    const handleCheck = (id) => {
        const nc = { ...checked, [id]: !checked[id] };
        setChecked(nc); persist(nc, pointsGiven);
    };

    const checkedCount = Object.values(checked).filter(Boolean).length;
    const percent = Math.round((checkedCount / LUNCH_HABITS.length) * 100);

    const handleClaim = () => {
        if (pointsGiven || checkedCount === 0) return;
        setScore(prev => prev + checkedCount * 5);
        setPointsGiven(true);
        persist(checked, true);
    };

    return (
        <div>
            {/* Lunch Tracker */}
            <div className="card">
                <div className="activity-header">
                    <div>
                        <h3>Zero-Waste Lunch Tracker</h3>
                        <p style={{ fontSize: '.8rem', marginTop: 3 }}>Earn 5 pts per green habit today</p>
                    </div>
                    <div className="stat-chip">{percent}%</div>
                </div>
                <div className="xp-bar-container" style={{ marginTop: 12 }}>
                    <div className="xp-bar-fill" style={{ width: `${percent}%`, background: 'linear-gradient(90deg,#f6d365,#fda085)' }} />
                </div>

                <div className="habit-list">
                    {LUNCH_HABITS.map(({ id, Icon, label }) => (
                        <label key={id} className={`habit-item ${checked[id] ? 'checked' : ''}`}>
                            <input type="checkbox" checked={!!checked[id]} onChange={() => handleCheck(id)} style={{ display: 'none' }} />
                            <div className="habit-check">
                                {checked[id]
                                    ? <CheckCircle size={18} color="var(--green-btn)" strokeWidth={2} />
                                    : <div style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid var(--green-pale)' }} />
                                }
                            </div>
                            <Icon size={17} color="var(--green-mid)" strokeWidth={2} style={{ flexShrink: 0 }} />
                            <span className="habit-label">{label}</span>
                        </label>
                    ))}
                </div>

                {checkedCount > 0 && !pointsGiven && (
                    <button onClick={handleClaim} style={{ marginTop: 14, width: '100%' }}>
                        Claim {checkedCount * 5} Eco Points
                        <ArrowRight size={15} strokeWidth={2} style={{ marginLeft: 6 }} />
                    </button>
                )}
                {pointsGiven && (
                    <div className="result-msg correct" style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle size={16} strokeWidth={2} />
                        Points claimed! Come back tomorrow.
                    </div>
                )}
            </div>

            {/* DIY Projects */}
            <div className="card" style={{ marginTop: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <Wrench size={18} color="var(--green-btn)" strokeWidth={2} />
                    <h3>DIY Reuse Projects</h3>
                </div>
                <p style={{ fontSize: '.8rem', marginBottom: 14 }}>Turn waste into something awesome</p>

                {!activeProject ? (
                    <div className="diy-grid">
                        {DIY_PROJECTS.map((proj, i) => (
                            <button key={i} className="diy-card" onClick={() => setActiveProject(proj)}>
                                <proj.Icon size={30} color="var(--green-btn)" strokeWidth={1.8} className="diy-icon" />
                                <span className="diy-title">{proj.title}</span>
                                <div className="diy-meta">
                                    <span className={`difficulty-badge diff-${proj.difficulty.toLowerCase()}`}>{proj.difficulty}</span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '.72rem' }}>{proj.time}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="project-detail">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                            <activeProject.Icon size={32} color="var(--green-btn)" strokeWidth={1.8} />
                            <div>
                                <h2>{activeProject.title}</h2>
                                <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                                    <span className={`difficulty-badge diff-${activeProject.difficulty.toLowerCase()}`}>{activeProject.difficulty}</span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '.78rem' }}>{activeProject.time}</span>
                                </div>
                            </div>
                        </div>

                        <h3 style={{ marginBottom: 8 }}>Materials</h3>
                        <ul className="materials-list">
                            {activeProject.materials.map((m, i) => <li key={i}>{m}</li>)}
                        </ul>

                        <h3 style={{ marginTop: 18, marginBottom: 8 }}>Steps</h3>
                        <ol className="steps-list">
                            {activeProject.steps.map((s, i) => <li key={i}>{s}</li>)}
                        </ol>

                        <button onClick={() => setActiveProject(null)} className="back-btn" style={{ marginTop: 20 }}>
                            <ChevronLeft size={16} strokeWidth={2} /> Back to Projects
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
