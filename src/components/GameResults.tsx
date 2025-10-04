import Button from "@/components/ui/Button";
import useGameStore from "@/store/useGameStore";
import { type Player } from "@/types";

type GameResultsProps = {
  winner?: Player;
};

export default function GameResults({ winner }: GameResultsProps) {
  const rematch = useGameStore((state) => state.rematch);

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
