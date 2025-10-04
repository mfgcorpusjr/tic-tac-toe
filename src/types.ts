export type Player = {
  name: string;
  symbol: string;
};

export type GameBoardTile = {
  row: number;
  col: number;
};

export type GameBoard = (string | undefined)[][];
