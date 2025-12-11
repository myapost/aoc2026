import readFile from "utils/readFile";

const upLimit = 100;
const downLimit = -1;

// 102 > 99 --> 102 - 99
// 99 > 99 -> 0

//-6 <=0 --> 99 - 6 = 93
// 2 ,l2 -> 2<=2 -> 0

interface ShiftResult {
  newVal: number;
  passed: boolean;
}

const shift = (curVal: number, val: number): ShiftResult => {
  if (val <= downLimit) {
    return { newVal: upLimit + val, passed: curVal !== 0 ? true : false };
  }

  if (val === upLimit) {
    return { newVal: 0, passed: false };
  }

  if (val === downLimit) {
    return { newVal: upLimit - 1, passed: curVal !== 0 ? true : false };
  }

  if (val > upLimit) {
    return { newVal: val - upLimit, passed: curVal !== 0 ? true : false };
  }

  return { newVal: val, passed: false };
};

const config: Record<string, (val: number, change: number) => ShiftResult> = {
  L: (val: number, change: number): ShiftResult => {
    return shift(val, val - change);
  },
  R: (val: number, change: number): ShiftResult => {
    return shift(val, val + change);
  },
};

const puzzle2 = async (file: string): Promise<number> => {
  const instructions = (await readFile(file)) as string[];
  let dial = 0;
  let current: ShiftResult = { newVal: 50, passed: false };
  for (const instruction of instructions) {
    const dir = instruction.slice(0, 1);
    const spins = parseInt(instruction.slice(1), 10);

    current = config[dir](current.newVal, spins % upLimit);
    const extras = Math.trunc(spins / upLimit);
    dial = dial + extras;

    if (current.passed) {
      dial++;
    }
    if (current.newVal === 0) {
      dial++;
    }
  }
  return dial;
};

export default puzzle2;
