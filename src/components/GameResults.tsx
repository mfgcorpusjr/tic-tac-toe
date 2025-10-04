import Button from "@/components/ui/Button";
import useGameStore from "@/store/useGameStore";

export default function GameResults() {
  const winner = useGameStore((state) => state.winner);
  const isDraw = useGameStore((state) => state.isDraw);
  const rematch = useGameStore((state) => state.rematch);

  if (!winner && !isDraw) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-zinc-900/50 flex justify-center items-center">
      <div className=" bg-zinc-900 max-w-lg w-full rounded shadow p-8 m-4 flex flex-col justify-center items-center gap-8">
        <h2 className="text-amber-200 text-2xl">Game Over!</h2>
        <div className="text-white">
          {winner ? `${winner.name} won!` : "It's a draw!"}
        </div>
        <Button onClick={rematch}>Rematch</Button>
      </div>
    </div>
  );
}
