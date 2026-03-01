export default function Leaderboard({ students }) {
  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Class Leaderboard 🏆</h2>

      {students.length === 0 && <p>No scores yet</p>}

      {students.map((student, index) => (
        <div key={index} style={{ margin: "5px" }}>
          {index + 1}. {student.name} — {student.score} pts
        </div>
      ))}
    </div>
  );
}