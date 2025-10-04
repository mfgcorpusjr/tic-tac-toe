import { create } from "zustand";

import { type Player } from "@/types";

const INITIAL_GAME_BOARD = [
  [undefined, undefined, undefined],
  [undefined, undefined, undefined],
  [undefined, undefined, undefined],
];

type GameStore = {
  activePlayerIndex: number;
  players: Player[];
  gameBoard: (string | undefined)[][];
  updateName: (player: Player) => void;
};

const useGameStore = create<GameStore>((set) => ({
  activePlayerIndex: 0,

  players: [
    { name: "Player 1", symbol: "X" },
    { name: "Player 2", symbol: "O" },
  ],

  gameBoard: INITIAL_GAME_BOARD,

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
