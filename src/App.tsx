import Header from "@/components/Header";
import Game from "@/components/Game";
import GameResults from "@/components/GameResults";

export default function App() {
  return (
    <>
      <div className="max-w-3xl mx-auto p-8 space-y-8">
        <Header />
        <Game />
      </div>

      <GameResults />
    </>
  );
}
