import { useState } from "react";

const lessons = [
  {
    title: "Why Landfills Are Harmful",
    content:
      "Landfills produce methane gas, which is a powerful greenhouse gas. They also contaminate soil and groundwater.",
    quiz: {
      question: "What gas do landfills produce?",
      options: ["Oxygen", "Methane", "Carbon Monoxide"],
      answer: "Methane"
    }
  },
  {
    title: "Ocean Plastic Problem",
    content:
      "Millions of tons of plastic enter oceans every year. Marine animals mistake plastic for food.",
    quiz: {
      question: "Why do marine animals eat plastic?",
      options: [
        "They are hungry",
        "They mistake it for food",
        "Plastic smells good"
      ],
      answer: "They mistake it for food"
    }
  },
  {
    title: "How Composting Works",
    content:
      "Composting turns food waste into nutrient-rich soil through natural decomposition.",
    quiz: {
      question: "What does composting create?",
      options: ["Plastic", "Soil", "Metal"],
      answer: "Soil"
    }
  },
  {
    title: "Reduce vs Reuse vs Recycle",
    content:
      "Reduce means using less. Reuse means using again. Recycle means converting waste into new materials.",
    quiz: {
      question: "What does reuse mean?",
      options: [
        "Throw away",
        "Use again",
        "Burn waste"
      ],
      answer: "Use again"
    }
  }
];

export default function LearningHub({ setScore, score }) {
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    setSelectedAnswer(option);
    setShowResult(true);
  };

  const facts = [
  "One plastic bottle takes 450 years to decompose!",
  "Recycling one aluminum can saves enough energy to run a TV for 3 hours.",
  "Composting reduces landfill waste by up to 30%."
];

  return (
    <div className="game-container">
      <h1>Interactive Learning Hub 📚</h1>

      <div className="card">
        <h3>Did You Know? 🔍</h3>
        <p>{facts[Math.floor(Math.random() * facts.length)]}</p>
    </div>

      {!selectedLesson ? (
        <div className="card">
          {lessons.map((lesson, index) => (
            <div key={index} style={{ margin: "10px" }}>
              <button onClick={() => setSelectedLesson(lesson)}>
                {lesson.title}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <h2>{selectedLesson.title}</h2>
          <p>{selectedLesson.content}</p>

          <h3>{selectedLesson.quiz.question}</h3>

          {selectedLesson.quiz.options.map((option, index) => (
            <div key={index}>
              <button onClick={() => handleAnswer(option)}>
                {option}
              </button>
            </div>
          ))}

          {showResult && (
            <p>
              {selectedAnswer === selectedLesson.quiz.answer
                ? "Correct! 🌱"
                : "Incorrect. Try Again."}
            </p>
          )}

          <button
            onClick={() => {
              setSelectedLesson(null);
              setShowResult(false);
              setSelectedAnswer(null);
            }}
          >
            Back to Lessons
          </button>
        </div>
      )}
    </div>
  );
}
