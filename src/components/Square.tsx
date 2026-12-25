type GameSymbol = "X" | "O" | null;

interface SquareProps {
  readonly name: GameSymbol;
  readonly label: string;
  readonly onSquareClick: () => void;
  readonly isWinning?: boolean;
  readonly disabled?: boolean;
}

export default function Square({
  name,
  label,
  onSquareClick,
  isWinning = false,
  disabled = false,
}: SquareProps) {
  const symbolClass = name === "X" ? " x" : name === "O" ? " o" : "";
  const className = `square${symbolClass}${isWinning ? " is-winner" : ""}`;

  return (
    <button className={className} aria-label={label} onClick={onSquareClick} disabled={disabled}>
      {name}
    </button>
  );
}
