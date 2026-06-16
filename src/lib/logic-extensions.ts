import Logic from "logic-solver";

type internalBits = {
  bits: Logic.Types.Constraint[];
};
export const Lext = {
  invertBits(bits: Logic.Bits) {
    return new Logic.Bits(
      (bits as unknown as internalBits).bits.map(Logic.not),
    );
  },
  negativeBits(bits: Logic.Bits) {
    return Logic.sum(Lext.invertBits(bits), Logic.constantBits(1));
  },
  isDouble(bits1: Logic.Bits, bits2: Logic.Bits) {
    const internal1 = bits1 as unknown as internalBits;
    const shifted1 = new Logic.Bits([
      Logic.FALSE,
      ...internal1.bits.slice(0, -1),
    ]);
    return Logic.and(
      Logic.equalBits(shifted1, bits2),
      Logic.not(internal1.bits[internal1.bits.length - 1]),
    );
  },
  is12Ratio(bits1: Logic.Bits, bits2: Logic.Bits) {
    return Logic.or(Lext.isDouble(bits1, bits2), Lext.isDouble(bits2, bits1));
  },
  clamp(bits: Logic.Bits, min: Logic.Bits, max: Logic.Bits) {
    return Logic.and(
      Logic.greaterThanOrEqual(bits, min),
      Logic.lessThanOrEqual(bits, max),
    );
  },
  isOneMore(bits1: Logic.Bits, bits2: Logic.Bits) {
    return Logic.equalBits(Logic.sum(bits1, Logic.constantBits(1)), bits2);
  },
  consecutive(bits1: Logic.Bits, bits2: Logic.Bits) {
    return Logic.or(Lext.isOneMore(bits1, bits2), Lext.isOneMore(bits2, bits1));
  },
  sameParity(bits1: Logic.Bits, bits2: Logic.Bits) {
    const internal1 = bits1 as unknown as internalBits;
    const internal2 = bits2 as unknown as internalBits;
    return Logic.equiv(internal1.bits[0], internal2.bits[0]);
  },
  oppositeParity(bits1: Logic.Bits, bits2: Logic.Bits) {
    return Logic.not(Lext.sameParity(bits1, bits2));
  },
};

// const solver = new Logic.Solver();

// const A = Logic.variableBits("A", 4);
// const B = Logic.variableBits("B", 4);
// solver.require(Lext.sameParity(A, B));
// solver.require(Lext.clamp(A, Logic.constantBits(1), Logic.constantBits(6)));
// solver.require(Lext.clamp(B, Logic.constantBits(1), Logic.constantBits(6)));

// const solutions: Logic.Solution[] = [];

// let current: Logic.Solution | null;
// while ((current = solver.solve())) {
//   solutions.push(current);
//   solver.forbid(current.getFormula());
// }

// solutions.map((sol) =>
//   console.log("A: ", sol.evaluate(A), ", B: ", sol.evaluate(B)),
// );
