import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

const wasteItems = [
  { name: "Plastic Bottle", type: "plastic" },
  { name: "Banana Peel", type: "organic" },
  { name: "Newspaper", type: "paper" },
  { name: "Aluminium Can", type: "metal" },
  { name: "Glass Bottle", type: "glass" },
  { name: "Food Scraps", type: "organic" },
  { name: "Wrapper", type: "plastic" },
  { name: "Cardboard Box", type: "paper" },
  { name: "Steel Spoon", type: "metal" }
];

const allBins = ["plastic", "paper", "metal", "organic", "glass"];

export default function SortingGame({ score, setScore }) {
  const [currentItem, setCurrentItem] = useState(null);
  const [timeLeft, setTimeLeft] = useState(10);
  const [gameOver, setGameOver] = useState(false);
  const [level, setLevel] = useState(1);
  const [showLevelUp, setShowLevelUp] = useState(false);

  // Detect Level Change
  useEffect(() => {
    const newLevel = Math.floor(score / 50) + 1;

    if (newLevel > level) {
      setLevel(newLevel);
      setShowLevelUp(true);

      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });

      setTimeout(() => {
        setShowLevelUp(false);
      }, 2000);
  }
  }, [score]);

  const getBaseTime = () => {
    return Math.max(10 - (level - 1), 6);
  };

  const getActiveBins = () => {
    return allBins.slice(0, Math.min(level + 1, allBins.length));
  };

  const getRandomItem = () => {
    const activeBins = getActiveBins();
    const filteredItems = wasteItems.filter((item) =>
      activeBins.includes(item.type)
    );
    const randomIndex = Math.floor(Math.random() * filteredItems.length);
    return filteredItems[randomIndex];
  };

  useEffect(() => {
    setCurrentItem(getRandomItem());
    setTimeLeft(getBaseTime());
  }, [level]);

  // Timer
  useEffect(() => {
    if (gameOver || showLevelUp) return;

    if (timeLeft === 0) {
      setGameOver(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, gameOver, showLevelUp]);

  const handleDrop = (binType) => {
    if (gameOver || showLevelUp || !currentItem) return;

    if (binType === currentItem.type) {
      setScore(score + 10);
      setCurrentItem(getRandomItem());
      setTimeLeft(getBaseTime());
    } else {
      setGameOver(true);
    }
  };

  const restartGame = () => {
    setScore(0);
    setLevel(1);
    setGameOver(false);
    setShowLevelUp(false);
    setCurrentItem(getRandomItem());
    setTimeLeft(10);
  };

  const xpPercent = ((score % 50) / 50) * 100;

  const binIcons = {
  plastic: "🧴",
  paper: "📄",
  metal: "🥫",
  organic: "🍃",
  glass: "🍾"
};

  return (
  <div className="game-container">
    <h1>EcoHeroes 🌍</h1>

  <div className="card">
    <h3>Level: {level}</h3>
    <p>Eco Points: {score}</p>
    <h3>⏳ Time Left: {timeLeft}s</h3>

    <div className="xp-bar-container">
      <div
        className="xp-bar-fill"
        style={{ width: `${xpPercent}%` }}
      ></div>
    </div>
  </div>

    {showLevelUp && (
      <div style={overlayStyle}>
        <h1 style={{ fontSize: "70px" }}>LEVEL {level}</h1>
      </div>
    )}

    {gameOver ? (
      <div className="card">
        <h2>Game Over</h2>
        <p>Final Score: {score}</p>
        <p>Level Reached: {level}</p>
        <button onClick={restartGame}>Retry</button>
      </div>
    ) : (
      <>
        {currentItem && (
          <div
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData("item", currentItem.type)
            }
            className="waste-item"
          >
            {currentItem.name}
          </div>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
            marginTop: "30px"
          }}
        >
          {getActiveBins().map((bin) => (
            <div
              key={bin}
              className="bin"
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(bin)}
            >
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "28px" }}>
                  {binIcons[bin]}
                </div>
                <div style={{ marginTop: "5px" }}>
                  {bin}
                </div>
              </div>
            </div>
  ))}
        </div>
      </>
    )}
  </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0,0,0,0.8)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000
};

const levelUpText = {
  color: "white",
  fontSize: "60px",
  animation: "pulse 1s infinite"
};

const binStyle = {
  width: "120px",
  height: "120px",
  border: "2px dashed green",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textTransform: "capitalize"
};