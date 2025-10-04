import { create } from "zustand";

import { type Player, type GameBoardTile, type GameBoard } from "@/types";
import { WINNING_COMBINATIONS } from "@/data";

const INITIAL_GAME_BOARD = [
  [undefined, undefined, undefined],
  [undefined, undefined, undefined],
  [undefined, undefined, undefined],
];

type GameStore = {
  activePlayerIndex: number;
  players: Player[];
  gameBoard: GameBoard;
  winner?: Player;
  isDraw?: boolean;
  updateName: (player: Player) => void;
  handleTurn: (board: GameBoardTile) => void;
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

  handleTurn: (board: GameBoardTile) => {
    set(() => {
      const { activePlayerIndex, players, gameBoard } = get();

      const { row, col } = board;
      const updatedGameBoard = [...gameBoard.map((board) => [...board])];
      updatedGameBoard[row][col] = players[activePlayerIndex].symbol;

      let hasWinner = false;
      for (const combination of WINNING_COMBINATIONS) {
        const first = updatedGameBoard[combination[0].row][combination[0].col];
        const second = updatedGameBoard[combination[1].row][combination[1].col];
        const third = updatedGameBoard[combination[2].row][combination[2].col];

        if (first && first == second && first === third) {
          hasWinner = true;
        }
      }

      return {
        activePlayerIndex: hasWinner
          ? activePlayerIndex
          : activePlayerIndex === 0
          ? 1
          : 0,
        gameBoard: updatedGameBoard,
        winner: hasWinner ? players[activePlayerIndex] : undefined,
        isDraw:
          gameBoard.flat().every((tile) => tile !== undefined) && !hasWinner,
      };
    });
  },
}));

export default useGameStore;
