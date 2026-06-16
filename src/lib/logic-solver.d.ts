// Type definitions for Logic Solver 2.0.1
// Project: https://github.com/meteor/logic-solver
// Definitions by: Natalie Wagner <https://github.com/flynow10>
// Definitions: https://github.com/DefinitelyTyped/DefinitelyTyped

declare namespace Types {
  type Variable = string;
  type Term = string | number;
  class Formula {}
  type Constraint = Types.Formula | Types.Term;
  type NestedConstraintArray = (Constraint | NestedConstraintArray)[];
  type NestedBitsConstraintArray = (
    | Constraint
    | Logic.Bits
    | NestedBitsConstraintArray
  )[];

  type Widen<T> = T extends string ? string : T;
}

declare namespace Logic {
  declare const TRUE: Types.Variable;
  declare const FALSE: Types.Variable;

  // Type Checking
  declare function isBits(value: unknown): value is Bits;
  declare function isTerm(value: unknown): value is Types.Term;
  declare function isFormula(value: unknown): value is Types.Formula;
  declare function isNameTerm(value: unknown): value is string;
  declare function isNumTerm(value: unknown): value is number;

  // Logic
  declare function not<T extends Types.Formula | Types.Term>(
    operand: T,
  ): Types.Widen<T>;
  declare function or(
    ...operands: Types.NestedConstraintArray
  ): Types.Constraint;
  declare function and(
    ...operands: Types.NestedConstraintArray
  ): Types.Constraint;
  declare function xor(
    ...operands: Types.NestedConstraintArray
  ): Types.Constraint;
  declare function implies(
    operand1: Types.Constraint,
    operand2: Types.Constraint,
  ): Types.Constraint;
  declare function equiv(
    operand1: Types.Constraint,
    operand2: Types.Constraint,
  ): Types.Constraint;
  declare function exactlyOne(
    ...operands: Types.NestedConstraintArray
  ): Types.Constraint;
  declare function atMostOne(
    ...operands: Types.NestedConstraintArray
  ): Types.Constraint;

  // Bits
  declare function constantBits(wholeNumber: number): Bits;
  declare function variableBits(
    baseName: Types.Variable,
    numBits: number,
  ): Bits;
  declare function equalBits(bits1: Bits, bits2: Bits): Types.Constraint;
  declare function lessThan(bits1: Bits, bits2: Bits): Types.Constraint;
  declare function lessThanOrEqual(bits1: Bits, bits2: Bits): Types.Constraint;
  declare function greaterThan(bits1: Bits, bits2: Bits): Types.Constraint;
  declare function greaterThanOrEqual(
    bits1: Bits,
    bits2: Bits,
  ): Types.Constraint;
  declare function sum(...operands: Types.NestedBitsConstraintArray): Bits;
  declare function weightedSum(
    formulas: Types.Constraint[],
    weights: number[],
  ): Bits;

  class Solver {
    require(...args: Types.Constraint[]): void;
    forbid(...args: Types.Constraint[]): void;
    solve(): Solution | null;
    solveAssuming(assumption: Types.Constraint): Solution | null;
    disablingAssertions(func: (...args) => infer T): T;

    getVarNum(variableName: Variable, noCreate?: boolean): number;
    getVarName(variableNum: number): Variable;
    toNameTerm(term: Types.Term): string;
    toNumTerm(term: Types.Term, noCreate?: boolean): number;
  }

  class Solution {
    getMap(): Record<Types.Variable, boolean>;
    getTrueVars(): Types.Variable[];
    evaluate(expression: Types.Term | Types.Formula): boolean | number;
    getFormula(): Types.Formula | Types.Term;
    getWeightedSum(formulas: Types.Constraint[], weights: number[]): number;
    ignoreUnknownVariables();
  }

  class Bits {
    constructor(formulas: Types.Constraint[]);
  }
}

declare module "logic-solver" {
  export { Types };
  export = Logic;
}
