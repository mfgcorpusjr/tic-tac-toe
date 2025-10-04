import Player from "@/components/Player";
import useGameStore from "@/store/useGameStore";

export default function Players() {
  const players = useGameStore((state) => state.players);
  const activePlayerIndex = useGameStore((state) => state.activePlayerIndex);

  return (
    <div className="flex flex-col md:flex-row gap-4">
      {players.map((player, index) => (
        <Player
          key={player.symbol}
          player={player}
          isActive={index === activePlayerIndex}
        />
      ))}
    </div>
  );
}
