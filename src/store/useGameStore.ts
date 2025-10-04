import { create } from "zustand";

import { type Player } from "@/types";

type GameStore = {
  activePlayerIndex: number;
  players: Player[];
  updateName: (player: Player) => void;
};

const useGameStore = create<GameStore>((set) => ({
  activePlayerIndex: 0,

  players: [
    { name: "Player 1", symbol: "X" },
    { name: "Player 2", symbol: "O" },
  ],

  updateName: (player: Player) => {
    set((state) => {
      const players = state.players.map((p) =>
        p.symbol === player.symbol ? { ...p, name: player.name } : p
      );
      return { players };
    });
  },
}));

export default useGameStore;
