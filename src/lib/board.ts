import Logic from "logic-solver";
import { padLeft } from "./utils";
import { Lext } from "./logic-extensions";

export type Given = {
  name: string;
  row: number;
  col: number;
  value: number;
  index: number;
};

export type Dot = {
  index1: number;
  index2: number;
  color: string;
  strokeColor?: string;
};

export type Line = {
  indices: number[];
  color: string;
};

export class Board {
  private _width: number;
  private _height: number;
  private bitWidth: number;
  private bitsGrid: Logic.Bits[];
  private constraints: Logic.Types.Constraint[] = [];
  private solutions: Logic.Solution[] = [];
  private givens: Given[] = [];
  private dots: Dot[] = [];
  private lines: Line[] = [];
  public puzzleIndex: number = -1;

  constructor(width: number, height: number) {
    this._width = width;
    this._height = height;
    this.bitWidth = this._width.toString(2).length;
    this.bitsGrid = new Array(this._width * this._height)
      .fill(0)
      .map((_, index) =>
        Logic.variableBits(this.getIndexName(index), this.bitWidth),
      );

    this.constrainAll(this.betweenMinMax);
    this.addRowColConstraints();
  }

  public addStandardRegion(regionWidth: number, regionHeight: number) {
    const numRegionsW = this._width / regionWidth;
    const numRegionsH = this._height / regionHeight;
    for (let regRow = 0; regRow < numRegionsH; regRow++) {
      for (let regCol = 0; regCol < numRegionsW; regCol++) {
        const startIndex =
          regRow * (regionHeight * this._width) + regCol * regionWidth;
        const region: number[] = [];
        for (let row = 0; row < regionHeight; row++) {
          for (let col = 0; col < regionWidth; col++) {
            region.push(startIndex + row * this._width + col);
          }
        }
        // console.log(region);
        this.addRegion(region);
      }
    }
  }

  public addRegion(indices: number[]) {
    for (let i = 0; i < indices.length - 1; i++) {
      for (let j = i + 1; j < indices.length; j++) {
        this.constraints.push(
          Logic.not(
            Logic.equalBits(
              this.getIndex(indices[i]),
              this.getIndex(indices[j]),
            ),
          ),
        );
      }
    }
  }

  public addRowColConstraints() {
    for (let i = 0; i < this._height; i++) {
      const rowIndices = new Array(this._width)
        .fill(0)
        .map((_, index) => index + i * this._width);
      this.addRegion(rowIndices);
    }

    for (let i = 0; i < this._width; i++) {
      const colIndices = new Array(this._height)
        .fill(0)
        .map((_, index) => i + index * this._width);
      this.addRegion(colIndices);
    }
  }

  public addBlackKropki(index1: number, index2: number) {
    this.dots.push({
      index1,
      index2,
      color: "black",
    });
    this.constraints.push(
      Lext.is12Ratio(this.getIndex(index1), this.getIndex(index2)),
    );
  }

  public addWhiteKropki(index1: number, index2: number) {
    this.dots.push({
      index1,
      index2,
      color: "white",
    });
    this.constraints.push(
      Lext.consecutive(this.getIndex(index1), this.getIndex(index2)),
    );
  }

  public addYellowKropki(index1: number, index2: number) {
    this.dots.push({
      index1,
      index2,
      color: "yellow",
    });
    this.constraints.push(
      Logic.not(Lext.consecutive(this.getIndex(index1), this.getIndex(index2))),
    );
  }

  public addParityLine(indices: number[]) {
    this.lines.push({
      indices: indices.slice(),
      color: "#f66f",
    });
    for (let i = 0; i < indices.length - 1; i++) {
      const index1 = indices[i];
      const index2 = indices[i + 1];
      this.constraints.push(
        Lext.oppositeParity(this.getIndex(index1), this.getIndex(index2)),
      );
    }
  }

  public addThermometer(indices: number[], slow: boolean = false) {
    this.lines.push({
      indices: indices.slice(),
      color: "#ccc",
    });
    this.dots.push({
      index1: indices[0],
      index2: indices[0],
      color: "#ccc",
      strokeColor: "#ccc",
    });
    for (let i = 0; i < indices.length - 1; i++) {
      const index1 = indices[i];
      const index2 = indices[i + 1];
      this.constraints.push(
        (slow ? Logic.greaterThanOrEqual : Logic.greaterThan)(
          this.getIndex(index2),
          this.getIndex(index1),
        ),
      );
    }
  }

  public addGiven(row: number, col: number, value: number) {
    this.givens.push(this.createGiven(row, col, value));
    this.constraints.push(
      Logic.equalBits(this.getRowCol(row, col), Logic.constantBits(value)),
    );
  }

  public addConstraint(constraint: Logic.Types.Constraint) {
    this.constraints.push(constraint);
  }

  public getRowCol(row: number, col: number): Logic.Bits {
    return this.bitsGrid[row * this._width + col];
  }

  public getIndex(index: number): Logic.Bits {
    return this.bitsGrid[index];
  }

  public getIndexName(index: number): string {
    const row = Math.floor(index / this._width);
    const col = Math.floor(index % this._width);
    return this.getRowColName(row, col);
  }

  public getRowColName(row: number, col: number): string {
    const rowPadding = this._height.toString(10).length;
    const colPadding = this._width.toString(10).length;
    return `r${padLeft(row.toString(), rowPadding, "0")}c${padLeft(col.toString(), colPadding, "0")}`;
  }

  public getWidth() {
    return this._width;
  }

  public getHeight() {
    return this._height;
  }

  public getGiven(row: number, col: number) {
    return this.givens.find((given) => given.row === row && given.col === col);
  }

  public getDots() {
    return this.dots;
  }

  public getLines() {
    return this.lines;
  }

  public solve() {
    this.solutions = [];
    const solver = new Logic.Solver();
    console.log(this.constraints.length);
    for (const constraint of this.constraints) {
      solver.require(constraint);
    }

    let current: Logic.Solution | null;
    while ((current = solver.solve())) {
      this.solutions.push(current);
      solver.forbid(current.getFormula());
    }
    if (this.solutions.length === 0) {
      return null;
    }
    return this.solutions[0];
  }

  public hasSolution() {
    return this.solutions.length > 0;
  }
  public getNumSolutions() {
    return this.solutions.length;
  }

  public getSolution(index: number = 0) {
    return this.solutions[index];
  }

  public getSolveValue(index: number, solveIndex: number = 0): number {
    const result = this.solutions[solveIndex].evaluate(this.bitsGrid[index]);
    if (typeof result === "number") {
      return result;
    }
    return -1;
  }

  public getSolvedGrid(solveIndex: number = 0): number[] {
    return this.bitsGrid.map((_, index) =>
      this.getSolveValue(index, solveIndex),
    );
  }

  public getSolvedGrid2D(solveIndex: number = 0): number[][] {
    const array = new Array(this._height)
      .fill(0)
      .map(() => new Array(this._width).fill(0));
    for (let i = 0; i < this._height; i++) {
      for (let j = 0; j < this._width; j++) {
        const index = i * this._width + j;
        array[i][j] = this.getSolveValue(index, solveIndex);
      }
    }
    return array;
  }

  private createGiven(row: number, col: number, value: number) {
    return {
      name: this.getRowColName(row, col),
      row,
      col,
      index: row * this._width + col,
      value: value,
    };
  }

  private betweenMinMax(row: number, col: number) {
    const bits = this.getRowCol(row, col);
    const one = Logic.constantBits(1);
    const max = Logic.constantBits(this._width);
    return Logic.and(
      Logic.greaterThanOrEqual(bits, one),
      Logic.lessThanOrEqual(bits, max),
    );
  }

  private constrainAll(
    constraintFactory: (row: number, col: number) => Logic.Types.Constraint,
  ) {
    for (let row = 0; row < this._height; row++) {
      for (let col = 0; col < this._width; col++) {
        this.constraints.push(constraintFactory.apply(this, [row, col]));
      }
    }
  }
}
