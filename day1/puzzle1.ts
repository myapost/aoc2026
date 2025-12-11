import readFile from "utils/readFile";

const upLimit = 100;
const downLimit = -1;

// 102 > 99 --> 102 - 99
// 99 > 99 -> 0

//-6 <=0 --> 99 - 6 = 93
// 2 ,l2 -> 2<=2 -> 0

const shift = (val: number): number => {
  if (val <= downLimit) {
    return upLimit + val;
  }

  if (val === upLimit) {
    return 0;
  }

  if (val === downLimit) {
    return upLimit - 1;
  }

  if (val > upLimit) {
    return val - upLimit;
  }

  return val;
};

const config: Record<string, (val: number, change: number) => number> = {
  L: (val: number, change: number) => {
    return shift(val - change);
  },
  R: (val: number, change: number) => {
    return shift(val + change);
  },
};
const puzzle1 = async (file: string): Promise<number> => {
  const instructions = (await readFile(file)) as string[];
  let dial = 0;
  let current = 50;
  for (const instruction of instructions) {
    const dir = instruction.slice(0, 1);
    const spins = parseInt(instruction.slice(1), 10);

    current = config[dir](current, spins % upLimit);
    if (current === 0) {
      dial++;
    }
  }
  return dial;
};

export default puzzle1;
