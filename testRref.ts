import REF from "utils/RREF";

const runREFTest = async () => {
  const coeff1 = [
    [0, 0, -2, 0, 7],
    [2, 4, -10, 6, 12],
    [2, 4, -5, 6, -5],
  ];

  const coeff_ = [
    [1, 2, 1],
    [3, -1, -2],
    [-2, 5, 6],
  ];

  const coeff = [
    [1, -2, 4],
    [2, 3, -1],
    [3, 1, 3],
  ];

  const rightHandSide = [0, 0, 0];

  const ref = new REF(coeff, rightHandSide);

  // console.log("Initial Augmented Matrix:");
  // console.table(ref.getAugmentedMatrix());
  // console.log("Pivot Row Index:", ref.findPivotRow());

  ref.rref();
  console.table(ref.getAugmentedMatrix());

  // ref.setAugmentedMatrix([
  //   [1, 0, 0, 0, 2],
  //   [0, 1, 0, 0, 3],
  //   [0, 0, 1, 0, -1],
  // ]);

  // console.log("check RREF:", ref.isInRREF());
};

export default runREFTest;
