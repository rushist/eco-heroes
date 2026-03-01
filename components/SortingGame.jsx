'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    Timer, Star, Zap, Package, FileText, Layers, Sprout, Wine,
    RotateCcw, AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

const wasteItems = [
    { name: 'Plastic Bottle', type: 'plastic' },
    { name: 'Banana Peel', type: 'organic' },
    { name: 'Newspaper', type: 'paper' },
    { name: 'Aluminium Can', type: 'metal' },
    { name: 'Glass Bottle', type: 'glass' },
    { name: 'Food Scraps', type: 'organic' },
    { name: 'Plastic Bag', type: 'plastic' },
    { name: 'Cardboard Box', type: 'paper' },
    { name: 'Steel Spoon', type: 'metal' },
];

const allBins = ['plastic', 'paper', 'metal', 'organic', 'glass'];

const BinIcon = ({ type, size = 28 }) => {
    const props = { size, strokeWidth: 1.8, color: 'var(--green-mid)' };
    if (type === 'plastic') return <Package {...props} />;
    if (type === 'paper') return <FileText {...props} />;
    if (type === 'metal') return <Layers {...props} />;
    if (type === 'organic') return <Sprout {...props} />;
    if (type === 'glass') return <Wine {...props} />;
    return null;
};

export default function SortingGame({ score, setScore }) {
    const [currentItem, setCurrentItem] = useState(null);
    const [timeLeft, setTimeLeft] = useState(10);
    const [gameOver, setGameOver] = useState(false);
    const [level, setLevel] = useState(1);
    const [showLevelUp, setShowLevelUp] = useState(false);
    const [dropFeedback, setDropFeedback] = useState(null);

    const getBaseTime = useCallback(() => Math.max(10 - (level - 1), 5), [level]);
    const getActiveBins = useCallback(() => allBins.slice(0, Math.min(level + 1, allBins.length)), [level]);

    const getRandomItem = useCallback(() => {
        const activeBins = allBins.slice(0, Math.min(level + 1, allBins.length));
        const filteredItems = wasteItems.filter(item => activeBins.includes(item.type));
        return filteredItems[Math.floor(Math.random() * filteredItems.length)];
    }, [level]);

    useEffect(() => {
        const newLevel = Math.floor(score / 50) + 1;
        if (newLevel > level) {
            setTimeout(() => {
                setLevel(newLevel);
                setShowLevelUp(true);
                confetti({ particleCount: 180, spread: 90, origin: { y: 0.6 } });
                setTimeout(() => setShowLevelUp(false), 2200);
            }, 0);
        }
    }, [score]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        setTimeout(() => {
            setCurrentItem(getRandomItem());
            setTimeLeft(getBaseTime());
        }, 0);
    }, [level]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        if (gameOver || showLevelUp) return;
        if (timeLeft === 0) {
            setTimeout(() => setGameOver(true), 0);
            return;
        }
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [timeLeft, gameOver, showLevelUp]);

    const handleDrop = (binType) => {
        if (gameOver || showLevelUp || !currentItem) return;
        if (binType === currentItem.type) {
            setScore(prev => prev + 10);
            setDropFeedback('correct');
            setCurrentItem(getRandomItem());
            setTimeLeft(getBaseTime());
        } else {
            setDropFeedback('wrong');
            setGameOver(true);
        }
        setTimeout(() => setDropFeedback(null), 500);
    };

    const restartGame = () => {
        setScore(0); setLevel(1); setGameOver(false);
        setShowLevelUp(false); setCurrentItem(getRandomItem());
        setTimeLeft(10); setDropFeedback(null);
    };

    useEffect(() => {
        setTimeout(() => setCurrentItem(getRandomItem()), 0);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const xpPercent = ((score % 50) / 50) * 100;
    const timePercent = (timeLeft / getBaseTime()) * 100;

    return (
        <>
            {/* Level-Up Overlay */}
            {showLevelUp && (
                <div className="level-overlay">
                    <div className="level-overlay-badge">
                        <Zap size={48} color="#4e8c62" strokeWidth={2} />
                        <div className="level-overlay-text">Level {level}</div>
                    </div>
                    <p>Keep sorting to stay on top!</p>
                </div>
            )}

            {/* Stats */}
            <div className="card">
                <div className="stats-row">
                    <div className="stat-chip"><Star size={14} strokeWidth={2} /> {score} pts</div>
                    <div className="stat-chip"><Zap size={14} strokeWidth={2} /> Level {level}</div>
                    <div className="stat-chip" style={{ color: timeLeft <= 3 ? '#c0392b' : undefined }}>
                        <Timer size={14} strokeWidth={2} /> {timeLeft}s
                    </div>
                </div>

                <div style={{ marginTop: 12 }}>
                    <div style={{ fontSize: '.7rem', color: 'var(--text-muted)', marginBottom: 4 }}>Time</div>
                    <div className="xp-bar-container">
                        <div className="xp-bar-fill" style={{
                            width: `${timePercent}%`,
                            background: timeLeft <= 3 ? 'linear-gradient(90deg,#e74c3c,#ec7063)' : undefined,
                        }} />
                    </div>
                </div>
                <div style={{ marginTop: 8 }}>
                    <div style={{ fontSize: '.7rem', color: 'var(--text-muted)', marginBottom: 4 }}>XP to next level</div>
                    <div className="xp-bar-container">
                        <div className="xp-bar-fill" style={{ width: `${xpPercent}%` }} />
                    </div>
                </div>
            </div>

            {/* Game Over */}
            {gameOver ? (
                <div className="card game-over-card">
                    <AlertCircle size={40} color="var(--green-mid)" strokeWidth={1.5} />
                    <h2 style={{ marginTop: 10 }}>Game Over</h2>
                    <div className="final-score">{score} pts</div>
                    <p style={{ marginBottom: 20 }}>Level {level} reached</p>
                    <button onClick={restartGame}>
                        <RotateCcw size={15} strokeWidth={2} style={{ marginRight: 6 }} />
                        Try Again
                    </button>
                </div>
            ) : (
                <>
                    {currentItem && (
                        <div style={{ textAlign: 'center' }}>
                            <div
                                draggable
                                onDragStart={(e) => e.dataTransfer.setData('item', currentItem.type)}
                                className="waste-item"
                                style={
                                    dropFeedback === 'correct' ? { outline: '3px solid #4e8c62' }
                                        : dropFeedback === 'wrong' ? { outline: '3px solid #e74c3c' }
                                            : {}
                                }
                            >
                                {currentItem.name}
                            </div>
                            <p style={{ fontSize: '.75rem', marginTop: 8, color: 'var(--text-muted)' }}>
                                Drag to the correct bin — or tap it
                            </p>
                        </div>
                    )}

                    <div className="bins-grid">
                        {getActiveBins().map((bin) => (
                            <div
                                key={bin}
                                className="bin"
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={() => handleDrop(bin)}
                                onClick={() => handleDrop(bin)}
                            >
                                <BinIcon type={bin} />
                                <div>{bin}</div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </>
    );
}
