import Header from "@/components/Header";
import Game from "@/components/Game";
import GameResults from "@/components/GameResults";
import useGameStore from "./store/useGameStore";

export default function App() {
  const winner = useGameStore((state) => state.winner);
  const isDraw = useGameStore((state) => state.isDraw);

  return (
    <>
      <div className="max-w-3xl mx-auto p-8 space-y-8">
        <Header />
        <Game />
      </div>

      {(winner || isDraw) && <GameResults winner={winner} />}
    </>
  );
}
