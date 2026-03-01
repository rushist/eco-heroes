import { useState, useEffect } from "react";
import SortingGame from "./components/SortingGame.jsx";
import Badges from "./components/Badges.jsx";
import Leaderboard from "./components/Leaderboard.jsx";

function App() {
  const [studentName, setStudentName] = useState("");
  const [score, setScore] = useState(0);
  const [students, setStudents] = useState([]);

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

  if (!studentName) {
    return (
      <div style={{ textAlign: "center" }}>
        <h1>EcoHeroes 🌍</h1>
        <input
          placeholder="Enter your name"
          onChange={(e) => setStudentName(e.target.value)}
        />
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>EcoHeroes 🌍</h1>
      <h3>Welcome, {studentName}</h3>
      <SortingGame score={score} setScore={setScore} />
      <Badges score={score} />
      <Leaderboard students={students} />
    </div>
  );
}

export default App;