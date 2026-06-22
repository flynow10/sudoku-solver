import { Board } from "./board";

export function drawBoard(ctx: CanvasRenderingContext2D, board: Board) {
  const width = board.getWidth();
  const height = board.getHeight();
  const canvasWidth = ctx.canvas.width;
  const canvasHeight = ctx.canvas.height;
  const margin = 10;

  const squareWidth = (canvasWidth - 2 * margin) / width;
  const squareHeight = (canvasHeight - 2 * margin) / height;

  ctx.font = `${Math.floor(squareHeight / 1.5)}px sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let i = 0; i < height; i++) {
    for (let j = 0; j < width; j++) {
      ctx.strokeRect(
        margin + squareWidth * j,
        margin + squareHeight * i,
        squareWidth,
        squareHeight,
      );
    }
  }

  const dots = board.getDots();
  for (let i = 0; i < dots.length; i++) {
    const dot = dots[i];
    const row =
      (Math.floor(dot.index1 / width) + Math.floor(dot.index2 / width)) / 2;
    const col =
      (Math.floor(dot.index1 % width) + Math.floor(dot.index2 % width)) / 2;
    if (i === 0) {
      console.log(col);
    }
    ctx.fillStyle = dot.color;
    if (dot.strokeColor) {
      ctx.strokeStyle = dot.strokeColor;
    } else {
      ctx.strokeStyle = "#000";
    }
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(
      margin + squareWidth * (col + 0.5),
      margin + squareHeight * (row + 0.5),
      squareWidth / 5,
      0,
      Math.PI * 2,
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  function indexToSquare(
    index: number,
    offset: number = margin,
    alignment = 0,
  ): [number, number] {
    return [
      offset + squareWidth * (Math.floor(index % width) + alignment),
      offset + squareHeight * (Math.floor(index / width) + alignment),
    ];
  }

  const lines = board.getLines();
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    ctx.strokeStyle = line.color;
    ctx.lineWidth = squareWidth / 8;
    ctx.lineCap = "round";
    ctx.lineJoin = "miter";
    ctx.beginPath();
    ctx.moveTo(...indexToSquare(line.indices[0], margin, 0.5));
    for (let j = 1; j < line.indices.length; j++) {
      ctx.lineTo(...indexToSquare(line.indices[j], margin, 0.5));
    }
    ctx.stroke();
  }
  for (let i = 0; i < height; i++) {
    for (let j = 0; j < width; j++) {
      const given = board.getGiven(i, j);
      const letterX = margin + squareWidth * (j + 0.5);
      const letterY = margin + squareHeight * (i + 0.5);
      if (given) {
        ctx.fillStyle = "#223398";
        ctx.fillText(given.value.toString(), letterX, letterY);
      } else if (board.hasSolution()) {
        ctx.fillStyle = "#000000";
        ctx.fillText(
          board.getSolveValue(i * width + j).toString(),
          letterX,
          letterY,
        );
      }
    }
  }
}
