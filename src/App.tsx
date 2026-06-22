import { useCallback, useEffect, useRef, useState } from "react";
import { Board } from "./lib/board";
import { drawBoard } from "./lib/draw";
import { Puzzles } from "./lib/puzzles";

const CanvasWidth = Math.floor(
  Math.min(window.innerHeight, window.innerWidth) - 150,
);
const CanvasHeight = CanvasWidth;
const BoardType = 6 as 4 | 6 | 9;
const board = new Board(BoardType, BoardType);

if (BoardType === 4) {
  board.addStandardRegion(2, 2);
} else if (BoardType === 6) {
  board.addStandardRegion(3, 2);
} else if (BoardType === 9) {
  board.addStandardRegion(3, 3);
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const board = useRef<Board>(new Board(9, 9));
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
    drawBoard(ctx, board.current);
    ctx.restore();
  }, []);

  const handleSolve = () => {
    board.current.solve();
  };

  useEffect(() => {
    if (puzzleIndex !== board.current.puzzleIndex) {
      const puzzle = Puzzles[puzzleIndex];
      board.current = new Board(puzzle.size, puzzle.size);
      switch (puzzle.size) {
        case 9:
          board.current.addStandardRegion(3, 3);
          break;
        case 4:
          board.current.addStandardRegion(2, 2);
          break;
        case 6:
          board.current.addStandardRegion(3, 2);
          break;
      }
      puzzle.initializer(board.current);
      board.current.puzzleIndex = puzzleIndex;
    }
  }, [puzzleIndex]);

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
    <div className="flex flex-row justify-center w-screen gap-2">
      <div className="flex flex-col gap-3">
        <canvas
          ref={canvasRef}
          className="rounded-lg bg-white"
          width={CanvasWidth}
          height={CanvasHeight}
        ></canvas>
        <button onClick={handleSolve}>Solve</button>
      </div>
      <div className="flex flex-col gap-2 h-min">
        <h4>Sudoku Solver</h4>
        <hr />
        <label htmlFor="puzzle-select">Select a puzzle:</label>
        <select
          name="puzzle-select"
          className="basis-1/2"
          onChange={(event) => {
            setPuzzleIndex(event.target.selectedIndex);
          }}
        >
          {Puzzles.map((puzzle, index) => (
            <option key={index} id={"puzzle-" + index}>
              {puzzle.name}
            </option>
          ))}
        </select>
        <div className="flex flex-col">
          <span>Puzzle: {Puzzles[puzzleIndex].name}</span>
          {Puzzles[puzzleIndex].url && (
            <a href={Puzzles[puzzleIndex].url}>Link to puzzle</a>
          )}
        </div>
      </div>
    </div>
  );
}
