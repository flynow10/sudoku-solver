import { useCallback, useEffect, useRef } from "react";
import { Board } from "./lib/board";
import { drawBoard } from "./lib/draw";

const CanvasWidth = Math.floor(
  Math.min(window.innerHeight, window.innerWidth) - 150,
);
const CanvasHeight = CanvasWidth;
const BoardType = 9 as 4 | 6 | 9;
const board = new Board(BoardType, BoardType);

if (BoardType === 4) {
  // 4 x 4 Regions
  board.addRegion([0, 1, 4, 5]);
  board.addRegion([2, 3, 6, 7]);
  board.addRegion([8, 9, 12, 13]);
  board.addRegion([10, 11, 14, 15]);
} else if (BoardType === 6) {
  // 6 x 6 Regions
  board.addRegion([0, 1, 2, 6, 7, 8]);
  board.addRegion([3, 4, 5, 9, 10, 11]);
  board.addRegion([12, 13, 14, 18, 19, 20]);
  board.addRegion([15, 16, 17, 21, 22, 23]);
  board.addRegion([24, 25, 26, 30, 31, 32]);
  board.addRegion([27, 28, 29, 33, 34, 35]);
} else if (BoardType === 9) {
  // 9 x 9 Regions
  for (let regRow = 0; regRow < 3; regRow++) {
    for (let regCol = 0; regCol < 3; regCol++) {
      const startIndex = regRow * 27 + regCol * 3;
      const region: number[] = [];
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          region.push(startIndex + row * 9 + col);
        }
      }
      console.log(region);
      board.addRegion(region);
    }
  }
}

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

// Thermodots https://logic-masters.de/Raetselportal/Raetsel/zeigen.php?id=000SAL
// board.addWhiteKropki(0, 1);
// board.addWhiteKropki(7, 8);
// board.addWhiteKropki(13, 22);
// board.addWhiteKropki(19, 20);
// board.addWhiteKropki(24, 25);
// board.addWhiteKropki(64, 65);
// board.addWhiteKropki(69, 70);
// board.addBlackKropki(18, 19);
// board.addBlackKropki(26, 25);
// board.addBlackKropki(40, 49);
// board.addBlackKropki(45, 46);
// board.addBlackKropki(53, 52);
// board.addYellowKropki(9, 18);
// board.addYellowKropki(16, 17);
// board.addYellowKropki(27, 28);
// board.addYellowKropki(48, 57);
// board.addYellowKropki(68, 77);
// board.addThermometer([4, 3, 12]);
// board.addThermometer([4, 5, 14]);
// board.addThermometer([38, 48]);
// board.addThermometer([42, 50]);
// board.addThermometer([63, 54, 55]);
// board.addThermometer([63, 72, 73]);
// board.addThermometer([67, 58, 59]);
// board.addThermometer([67, 58, 57]);
// board.addThermometer([67, 76, 75]);
// board.addThermometer([67, 76, 77]);
// board.addThermometer([71, 62, 61]);
// board.addThermometer([71, 80, 79]);

// Rose puzzle 2 https://logic-masters.de/Raetselportal/Raetsel/zeigen.php?id=000O1W
// board.addGiven(0, 2, 6);
// board.addGiven(1, 1, 3);
// board.addGiven(3, 0, 1);
// board.addGiven(3, 1, 2);
// board.addParityLine([12, 13, 14, 15, 16, 17]);
// board.addParityLine([20, 21, 28, 35, 34, 33, 32, 31, 30, 25, 20]);
// const six3 = Logic.equalBits(board.getIndex(3), Logic.constantBits(6));
// const six8 = Logic.equalBits(board.getIndex(8), Logic.constantBits(6));
// const six9 = Logic.equalBits(board.getIndex(9), Logic.constantBits(6));
// const five3 = Logic.equalBits(board.getIndex(3), Logic.constantBits(5));
// const five8 = Logic.equalBits(board.getIndex(8), Logic.constantBits(5));
// const five9 = Logic.equalBits(board.getIndex(9), Logic.constantBits(5));
// board.addConstraint(
//   Logic.or(
//     Logic.and(six3, five8, five9),
//     Logic.and(five3, five8, six9),
//     Logic.and(five3, six8, five9),
//   ),
// );

// board.addWhiteKropki(8, 14);
// board.addWhiteKropki(13, 14);
// board.addWhiteKropki(14, 20);
// board.addWhiteKropki(15, 16);
// board.addWhiteKropki(20, 26);
// board.addWhiteKropki(26, 32);
// board.addWhiteKropki(30, 31);
// board.addWhiteKropki(32, 33);
// board.addWhiteKropki(33, 34);
// board.addWhiteKropki(34, 35);

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // const board = useRef(new Board(4, 4));
  /**
   * @param deltaTime Time since the last frame in ms
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onLoop = useCallback((_deltaTime: number) => {
    // Do something here
  }, []);

  /**
   * @param deltaTime Time since the last frame in ms
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const draw = useCallback((_deltaTime: number) => {
    if (canvasRef.current === null) return;
    const ctx = canvasRef.current.getContext("2d")!;
    ctx.clearRect(0, 0, CanvasWidth, CanvasHeight);
    ctx.save();
    drawBoard(ctx, board);
    ctx.restore();
  }, []);

  const handleSolve = () => {
    console.log(board.solve());
    if (board.hasSolution()) {
      board.getSolvedGrid2D().map((arr) => console.log(arr));
      console.log("Num Solutions: ", board.getNumSolutions());
    }
  };

  useEffect(() => {
    let active = true;
    let lastTime = 0;
    function loop(time: number) {
      const deltaTime = Math.max(50 / 3, time - lastTime);
      if (active) {
        onLoop(deltaTime);
        draw(deltaTime);
        lastTime = time;
        window.requestAnimationFrame(loop);
      }
    }
    loop(0);
    return () => {
      active = false;
    };
  }, [onLoop, draw]);
  return (
    <div className="flex flex-row justify-evenly w-screen">
      <div className="flex flex-col gap-3">
        <canvas
          ref={canvasRef}
          className="rounded-lg bg-white"
          width={CanvasWidth}
          height={CanvasHeight}
        ></canvas>
        <button onClick={handleSolve}>Solve</button>
      </div>
    </div>
  );
}
