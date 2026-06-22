import Logic from "logic-solver";
import { Board } from "./board";

export type PuzzleSize = 4 | 6 | 9;
export type Puzzle = {
  size: PuzzleSize;
  name: string;
  url: string;
  initializer: (board: Board) => Board;
};

export const Puzzles: Puzzle[] = [
  {
    name: "Standard Sudoku",
    url: "",
    size: 9,
    initializer(board) {
      board.addGiven(1, 1, 1);
      board.addGiven(0, 7, 4);
      board.addGiven(0, 8, 5);
      board.addGiven(1, 8, 3);
      board.addGiven(1, 6, 7);
      board.addGiven(2, 2, 9);
      board.addGiven(2, 3, 2);
      board.addGiven(3, 2, 8);
      board.addGiven(4, 1, 2);
      board.addGiven(4, 5, 5);
      board.addGiven(5, 3, 7);
      board.addGiven(5, 5, 3);
      board.addGiven(6, 1, 5);
      board.addGiven(6, 2, 7);
      board.addGiven(6, 4, 1);
      board.addGiven(6, 7, 9);
      board.addGiven(7, 0, 2);
      board.addGiven(7, 3, 3);
      board.addGiven(7, 5, 4);
      board.addGiven(7, 8, 7);
      board.addGiven(8, 0, 4);
      board.addGiven(8, 1, 9);
      board.addGiven(8, 2, 3);
      board.addGiven(8, 6, 8);
      return board;
    },
  },
  {
    name: "Thermodots",
    url: "https://logic-masters.de/Raetselportal/Raetsel/zeigen.php?id=000SAL",
    size: 9,
    initializer(board) {
      board.addWhiteKropki(0, 1);
      board.addWhiteKropki(7, 8);
      board.addWhiteKropki(13, 22);
      board.addWhiteKropki(19, 20);
      board.addWhiteKropki(24, 25);
      board.addWhiteKropki(64, 65);
      board.addWhiteKropki(69, 70);
      board.addBlackKropki(18, 19);
      board.addBlackKropki(26, 25);
      board.addBlackKropki(40, 49);
      board.addBlackKropki(45, 46);
      board.addBlackKropki(53, 52);
      board.addYellowKropki(9, 18);
      board.addYellowKropki(16, 17);
      board.addYellowKropki(27, 28);
      board.addYellowKropki(48, 57);
      board.addYellowKropki(68, 77);
      board.addThermometer([4, 3, 12]);
      board.addThermometer([4, 5, 14]);
      board.addThermometer([38, 48]);
      board.addThermometer([42, 50]);
      board.addThermometer([63, 54, 55]);
      board.addThermometer([63, 72, 73]);
      board.addThermometer([67, 58, 59]);
      board.addThermometer([67, 58, 57]);
      board.addThermometer([67, 76, 75]);
      board.addThermometer([67, 76, 77]);
      board.addThermometer([71, 62, 61]);
      board.addThermometer([71, 80, 79]);
      return board;
    },
  },
  {
    name: "Rose Puzzle 2",
    url: "https://logic-masters.de/Raetselportal/Raetsel/zeigen.php?id=000O1W",
    size: 6,
    initializer(board) {
      board.addGiven(0, 2, 6);
      board.addGiven(1, 1, 3);
      board.addGiven(3, 0, 1);
      board.addGiven(3, 1, 2);
      board.addParityLine([12, 13, 14, 15, 16, 17]);
      board.addParityLine([20, 21, 28, 35, 34, 33, 32, 31, 30, 25, 20]);
      const six3 = Logic.equalBits(board.getIndex(3), Logic.constantBits(6));
      const six8 = Logic.equalBits(board.getIndex(8), Logic.constantBits(6));
      const six9 = Logic.equalBits(board.getIndex(9), Logic.constantBits(6));
      const five3 = Logic.equalBits(board.getIndex(3), Logic.constantBits(5));
      const five8 = Logic.equalBits(board.getIndex(8), Logic.constantBits(5));
      const five9 = Logic.equalBits(board.getIndex(9), Logic.constantBits(5));
      board.addConstraint(
        Logic.or(
          Logic.and(six3, five8, five9),
          Logic.and(five3, five8, six9),
          Logic.and(five3, six8, five9),
        ),
      );
      board.addWhiteKropki(8, 14);
      board.addWhiteKropki(13, 14);
      board.addWhiteKropki(14, 20);
      board.addWhiteKropki(15, 16);
      board.addWhiteKropki(20, 26);
      board.addWhiteKropki(26, 32);
      board.addWhiteKropki(30, 31);
      board.addWhiteKropki(32, 33);
      board.addWhiteKropki(33, 34);
      board.addWhiteKropki(34, 35);
      return board;
    },
  },
];
