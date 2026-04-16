import React, { useState } from "react";

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const winner = calculateWinner(board);

  function handleClick(index) {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);

    const win = calculateWinner(newBoard);
    if (win) {
      setScores((prev) => ({ ...prev, [win]: prev[win] + 1 }));
    }
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  }

  function resetAll() {
    setScores({ X: 0, O: 0 });
    resetGame();
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🔥 Tic Tac Toe Pro</h1>

        <div style={styles.scoreBoard}>
          <div style={styles.scoreBox}>X: {scores.X}</div>
          <div style={styles.scoreBox}>O: {scores.O}</div>
        </div>

        <div style={styles.grid}>
          {board.map((cell, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              style={{
                ...styles.cell,
                color: cell === "X" ? "#ff4d6d" : "#4cc9f0",
                boxShadow: cell ? "0 0 15px rgba(255,255,255,0.6)" : "none",
              }}
            >
              {cell}
            </button>
          ))}
        </div>

        <p style={styles.status}>
          {winner
            ? `🎉 Winner: ${winner}`
            : `Turn: ${isXTurn ? "X" : "O"}`}
        </p>

        <div style={styles.buttons}>
          <button style={styles.btn} onClick={resetGame}>Restart</button>
          <button style={styles.btn2} onClick={resetAll}>Reset Score</button>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d)",
    fontFamily: "sans-serif",
  },
  card: {
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(12px)",
    padding: "30px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 10px 40px rgba(0,0,0,0.8)",
  },
  title: {
    color: "#fdbb2d",
    marginBottom: "15px",
    letterSpacing: "1px",
  },
  scoreBoard: {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "15px",
    color: "#fff",
  },
  scoreBox: {
    padding: "10px 20px",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.2)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 90px)",
    gap: "12px",
    justifyContent: "center",
    margin: "20px 0",
  },
  cell: {
    width: "90px",
    height: "90px",
    fontSize: "32px",
    fontWeight: "bold",
    borderRadius: "20px",
    border: "2px solid rgba(255,255,255,0.2)",
    cursor: "pointer",
    background: "linear-gradient(145deg, #141e30, #243b55)",
    color: "white",
    transition: "0.3s",
  },
  status: {
    color: "#fdbb2d",
    marginBottom: "10px",
    fontSize: "18px",
  },
  buttons: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
  },
  btn: {
    padding: "10px 15px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "#ff416c",
    color: "white",
    fontWeight: "bold",
  },
  btn2: {
    padding: "10px 15px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "#11998e",
    color: "white",
    fontWeight: "bold",
  },
};
