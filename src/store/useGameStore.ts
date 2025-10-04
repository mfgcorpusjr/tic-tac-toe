import { create } from "zustand";

import { type Player, type Board } from "@/types";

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
  handleTurn: (board: Board) => void;
};

const useGameStore = create<GameStore>((set, get) => ({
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

  handleTurn: (board: Board) => {
    set((state) => {
      const updatedGameBoard = [...state.gameBoard.map((board) => [...board])];

      const { players, activePlayerIndex } = get();
      updatedGameBoard[board.row][board.col] =
        players[activePlayerIndex].symbol;

      return {
        activePlayerIndex: activePlayerIndex === 0 ? 1 : 0,
        gameBoard: updatedGameBoard,
      };
    });
  },
}));

export default useGameStore;
