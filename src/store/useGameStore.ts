import { create } from "zustand";

import { type Player, type GameBoardTile, type GameBoard } from "@/types";
import { WINNING_COMBINATIONS } from "@/data";

const INITIAL_PLAYERS: Player[] = [
  { name: "Player 1", symbol: "X" },
  { name: "Player 2", symbol: "O" },
];

const INITIAL_GAME_BOARD: GameBoard = [
  [undefined, undefined, undefined],
  [undefined, undefined, undefined],
  [undefined, undefined, undefined],
];

const hasWinner = (gameBoard: GameBoard) => {
  return WINNING_COMBINATIONS.some((combination) => {
    const first = gameBoard[combination[0].row][combination[0].col];
    const second = gameBoard[combination[1].row][combination[1].col];
    const third = gameBoard[combination[2].row][combination[2].col];
    return first && first == second && first === third;
  });
};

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

const useGameStore = create<GameStore>((set, get) => ({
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
    set(() => {
      const { activePlayerIndex, players, gameBoard } = get();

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
