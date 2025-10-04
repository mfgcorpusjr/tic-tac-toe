import Players from "@/components/Players";
import GameBoard from "@/components/GameBoard";

export default function Game() {
  return (
    <div className="bg-zinc-900 rounded shadow p-8 space-y-8">
      <Players />
      <GameBoard />
    </div>
  );
}
