'use client';

import { useState } from 'react';
import { Factory, Waves, Recycle, RefreshCw, CheckCircle, XCircle, ChevronLeft, BookOpen, Lightbulb } from 'lucide-react';

const lessons = [
    {
        Icon: Factory,
        title: 'Why Landfills Are Harmful',
        content:
            'Landfills produce methane gas — a powerful greenhouse gas. They also contaminate soil and groundwater, threatening local ecosystems.',
        quiz: {
            question: 'What harmful gas do landfills produce?',
            options: ['Oxygen', 'Methane', 'Carbon Monoxide'],
            answer: 'Methane',
        },
    },
    {
        Icon: Waves,
        title: 'Ocean Plastic Problem',
        content:
            'Millions of tons of plastic enter our oceans every year. Marine animals mistake plastic for food, causing severe harm to ocean biodiversity.',
        quiz: {
            question: 'Why do marine animals eat plastic?',
            options: ['They are hungry', 'They mistake it for food', 'Plastic smells good'],
            answer: 'They mistake it for food',
        },
    },
    {
        Icon: Recycle,
        title: 'How Composting Works',
        content:
            'Composting turns food waste into nutrient-rich soil through natural decomposition. It reduces landfill waste and helps plants grow.',
        quiz: {
            question: 'What does composting produce?',
            options: ['Plastic', 'Nutrient-rich soil', 'Metal'],
            answer: 'Nutrient-rich soil',
        },
    },
    {
        Icon: RefreshCw,
        title: 'Reduce, Reuse, Recycle',
        content:
            'Reduce means using less. Reuse means using again. Recycle means converting waste into new materials — the three pillars of sustainable living.',
        quiz: {
            question: 'What does REUSE mean?',
            options: ['Throw away', 'Use again', 'Burn waste'],
            answer: 'Use again',
        },
    },
];

const facts = [
    'One plastic bottle takes 450 years to decompose.',
    'Recycling one aluminium can saves enough energy to run a TV for 3 hours.',
    'Composting reduces landfill waste by up to 30%.',
    'Over 1 million seabirds die from ocean plastic every year.',
];

export default function LearningHub({ setScore, score }) {
    const [selectedLesson, setSelectedLesson] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [scored, setScored] = useState(false);
    const [fact] = useState(() => facts[Math.floor(Math.random() * facts.length)]);

    const handleAnswer = (option) => {
        if (showResult) return;
        setSelectedAnswer(option);
        setShowResult(true);
        if (option === selectedLesson.quiz.answer && !scored) {
            setScore(prev => prev + 15);
            setScored(true);
        }
    };

    const goBack = () => {
        setSelectedLesson(null);
        setSelectedAnswer(null);
        setShowResult(false);
        setScored(false);
    };

    return (
        <div>
            {/* Fact strip */}
            <div className="fact-card">
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <Lightbulb size={16} color="var(--green-btn)" strokeWidth={2} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{fact}</span>
                </div>
            </div>

            {!selectedLesson ? (
                <div className="card" style={{ marginTop: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                        <BookOpen size={18} color="var(--green-btn)" strokeWidth={2} />
                        <h3>Lessons</h3>
                    </div>
                    <div className="lesson-list">
                        {lessons.map((lesson, index) => (
                            <button
                                key={index}
                                className="lesson-btn"
                                onClick={() => setSelectedLesson(lesson)}
                            >
                                <lesson.Icon size={20} color="var(--green-btn)" strokeWidth={1.8} style={{ flexShrink: 0 }} />
                                <span>{lesson.title}</span>
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="card" style={{ marginTop: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                        <selectedLesson.Icon size={24} color="var(--green-btn)" strokeWidth={1.8} style={{ flexShrink: 0 }} />
                        <h2 style={{ textAlign: 'left' }}>{selectedLesson.title}</h2>
                    </div>

                    <p style={{ lineHeight: 1.65, textAlign: 'left', marginBottom: 20 }}>
                        {selectedLesson.content}
                    </p>

                    <h3 style={{ textAlign: 'left', marginBottom: 10 }}>Quick Quiz</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '.88rem', textAlign: 'left', marginBottom: 12 }}>
                        {selectedLesson.quiz.question}
                    </p>

                    <div className="quiz-options">
                        {selectedLesson.quiz.options.map((option, index) => {
                            let cls = 'quiz-option';
                            if (showResult) {
                                if (option === selectedLesson.quiz.answer) cls += ' correct';
                                else if (option === selectedAnswer) cls += ' wrong';
                            }
                            return (
                                <button key={index} className={cls} onClick={() => handleAnswer(option)}>
                                    {option}
                                </button>
                            );
                        })}
                    </div>

                    {showResult && (
                        <div className={`result-msg ${selectedAnswer === selectedLesson.quiz.answer ? 'correct' : 'wrong'}`}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                {selectedAnswer === selectedLesson.quiz.answer
                                    ? <><CheckCircle size={16} strokeWidth={2} /> Correct! +15 eco points</>
                                    : <><XCircle size={16} strokeWidth={2} /> Incorrect — answer: {selectedLesson.quiz.answer}</>
                                }
                            </div>
                        </div>
                    )}

                    <button onClick={goBack} className="back-btn" style={{ marginTop: 18 }}>
                        <ChevronLeft size={16} strokeWidth={2} />
                        Back to Lessons
                    </button>
                </div>
            )}
        </div>
    );
}
