import useGameStore from "@/store/useGameStore";

export default function GameBoard() {
  const gameBoard = useGameStore((state) => state.gameBoard);

  return (
    <div className="grid grid-cols-3 gap-4">
      {gameBoard.map((row, rowIndex) => {
        return row.map((col, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className="bg-amber-100 aspect-square flex justify-center items-center text-6xl"
          >
            {col}
          </div>
        ));
      })}
    </div>
  );
}
