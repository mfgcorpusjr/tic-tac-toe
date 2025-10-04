import { create } from "zustand";

import { type Player, type GameBoardTile, type GameBoard } from "@/types";
import { INITIAL_PLAYERS, INITIAL_GAME_BOARD } from "@/data";
import { hasWinner } from "@/utils";

type GameStore = {
  activePlayerIndex: number;
  players: Player[];
  gameBoard: GameBoard;
  winner?: Player;
  isDraw?: boolean;
  updateName: (player: Player) => void;
  handleTurn: (board: GameBoardTile) => void;
  rematch: () => void;
};

const useGameStore = create<GameStore>((set) => ({
  activePlayerIndex: 0,
  players: INITIAL_PLAYERS,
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
    set((state) => {
      const { activePlayerIndex, players, gameBoard } = state;

      const { row, col } = board;
      const updatedGameBoard = [...gameBoard.map((board) => [...board])];
      updatedGameBoard[row][col] = players[activePlayerIndex].symbol;

      const _hasWinner = hasWinner(updatedGameBoard);

      return {
        activePlayerIndex: _hasWinner
          ? activePlayerIndex
          : activePlayerIndex === 0
          ? 1
          : 0,
        gameBoard: updatedGameBoard,
        winner: _hasWinner ? players[activePlayerIndex] : undefined,
        isDraw:
          updatedGameBoard.flat().every((tile) => tile !== undefined) &&
          !_hasWinner,
      };
    });
  },

  rematch: () => {
    set(() => ({
      activePlayerIndex: 0,
      players: INITIAL_PLAYERS,
      gameBoard: INITIAL_GAME_BOARD,
      winner: undefined,
      isDraw: undefined,
    }));
  },
}));

export default useGameStore;
