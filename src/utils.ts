import { type GameBoard } from "@/types";
import { WINNING_COMBINATIONS } from "@/data";

export const hasWinner = (gameBoard: GameBoard) => {
  return WINNING_COMBINATIONS.some((combination) => {
    const first = gameBoard[combination[0].row][combination[0].col];
    const second = gameBoard[combination[1].row][combination[1].col];
    const third = gameBoard[combination[2].row][combination[2].col];
    return first && first == second && first === third;
  });
};
