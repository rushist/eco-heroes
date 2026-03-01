import { useState, useEffect } from "react";
import SortingGame from "./components/SortingGame.jsx";
import Badges from "./components/Badges.jsx";
import Leaderboard from "./components/Leaderboard.jsx";
import LearningHub from "./components/LearningHub.jsx";

function App() {
  const [studentName, setStudentName] = useState("");
  const [score, setScore] = useState(0);
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState("game");

  // Load leaderboard from localStorage
  useEffect(() => {
    const savedStudents = localStorage.getItem("ecoLeaderboard");
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    }
  }, []);

  // Save leaderboard whenever it changes
  useEffect(() => {
    localStorage.setItem("ecoLeaderboard", JSON.stringify(students));
  }, [students]);

  // Update leaderboard when score changes
  useEffect(() => {
    if (!studentName) return;

    const updated = [...students];
    const existing = updated.find((s) => s.name === studentName);

    if (existing) {
      existing.score = score;
    } else {
      updated.push({ name: studentName, score });
    }

    updated.sort((a, b) => b.score - a.score);
    setStudents(updated);
  }, [score]);

  // Login Screen
  if (!studentName) {
    return (
      <div className="game-container">
        <h1>EcoHeroes 🌍</h1>
        <div className="card">
          <input
            placeholder="Enter your name"
            onChange={(e) => setStudentName(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              width: "200px"
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <h1>EcoHeroes 🌍</h1>
      <h3>Welcome, {studentName}</h3>

      {/* Navigation Tabs */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setActiveTab("game")}>
          Game
        </button>
        <button onClick={() => setActiveTab("learning")}>
          Learning Hub
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "game" && (
        <>
          <SortingGame score={score} setScore={setScore} />
          <Badges score={score} />
          <Leaderboard students={students} />
        </>
      )}

      {activeTab === "learning" && (
        <LearningHub setScore={setScore} score={score} />
      )}
    </div>
  );
}

export default App;