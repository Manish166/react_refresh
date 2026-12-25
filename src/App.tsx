import { useState } from "react";
import Square from "./components/Square";

type GameSymbol = "X" | "O" | null;

interface SquareItem {
  id: number;
  value: GameSymbol;
}

function winningLines(size: number): number[][] {
  const lines: number[][] = [];
  const diag1: number[] = [];
  const diag2: number[] = [];

  for (let i = 0; i < size; i++) {
    const rows: number[] = [];
    const cols: number[] = [];
    for (let j = 0; j < size; j++) {
      rows.push(i * size + j);
      cols.push(j * size + i);
    }
    lines.push(rows, cols);
    diag1.push(i * size + i);
    diag2.push(i * size + (size - 1 - i));
  }
  lines.push(diag1, diag2);
  return lines;
}

const createInitialBoard = (): SquareItem[] =>
  Array.from({ length: 9 }, (_, index) => ({
    id: index,
    value: null,
  }));

function App() {
  const [squares, setSquares] = useState<SquareItem[]>(createInitialBoard);
  const [isXNext, setIsXNext] = useState<boolean>(true);
  const [winnerSymbol, setWinnerSymbol] = useState<GameSymbol>(null);
  const currentPlayer: "X" | "O" = isXNext ? "X" : "O";

  const winningLine = winnerSymbol
    ? (winningLines(3).find((line) =>
        line.every((index) => squares[index]?.value === winnerSymbol),
      ) ?? null)
    : null;
  const displayedSymbol = winnerSymbol ?? currentPlayer;

  const handleSquareClick = (id: number) => {
    if (winnerSymbol) return;
    const target = squares.find((sq) => sq.id === id);
    if (!target || target.value != null) return;
    setSquares((prevSquares) =>
      prevSquares.map((sq) => (sq.id === id ? { ...sq, value: currentPlayer } : sq)),
    );
    setIsXNext((prev) => !prev);
  };

  const handleCheckmate = () => {
    const winningLinesArray = winningLines(3);
    for (const line of winningLinesArray) {
      const firstSymbol: GameSymbol = squares[line[0]]?.value;
      if (firstSymbol && line.every((index) => squares[index].value === firstSymbol)) {
        setWinnerSymbol(firstSymbol);
      }
    }
  };

  const gameReset = () => {
    setSquares(createInitialBoard());
    setIsXNext(true);
    setWinnerSymbol(null);
  };

  return (
    <main className="app">
      <h1 className="app-title">Tic Tac Toe</h1>

      <div className={`status-card${winnerSymbol ? " is-win" : ""}`} aria-live="polite">
        <span className="status-label">{winnerSymbol ? "Winner" : "Next player"}</span>
        <span className={`player-chip ${displayedSymbol.toLowerCase()}`}>{displayedSymbol}</span>
      </div>

      <div className="board">
        {squares.map((square) => (
          <Square
            key={square.id}
            name={square.value}
            label={`Cell ${square.id + 1}${square.value ? `: ${square.value}` : ", empty"}`}
            isWinning={winningLine?.includes(square.id) ?? false}
            disabled={Boolean(winnerSymbol) || square.value != null}
            onSquareClick={() => handleSquareClick(square.id)}
          />
        ))}
      </div>

      <div className="actions">
        <button className="action action-primary" onClick={handleCheckmate}>
          Checkmate
        </button>
        <button className="action action-secondary" onClick={gameReset}>
          Reset
        </button>
      </div>
    </main>
  );
}

export default App;
