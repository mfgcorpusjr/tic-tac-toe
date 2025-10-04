import Header from "@/components/Header";
import GameBoard from "@/components/GameBoard";

export default function App() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <Header />
      <GameBoard />
    </div>
  );
}
