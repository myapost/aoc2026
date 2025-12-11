import readFile from "utils/readFile";

const getRanges = (line: string): number[][] => {
  return line.split(",").map((range) =>
    range
      .trim()
      .split("-")
      .map((val) => Number(val))
  );
};

// Now, an ID is invalid if it is made only of some sequence of digits repeated at least twice
// 11-22 still has two invalid IDs, 11 and 22.
// 95-115 now has two invalid IDs, 99 and 111.
const isValidId = (id: number) => {
  const idStr = id.toString();
  const len = idStr.length;
  for (let subLen = 1; subLen <= Math.floor(len / 2); subLen++) {
    const canBeRepeated = len % subLen === 0;
    if (!canBeRepeated) continue;

    const numOfRepetitions = len / subLen;
    const pattern = idStr.slice(0, subLen);

    const repeatedStr = pattern.repeat(numOfRepetitions);
    if (repeatedStr === idStr) {
      return false;
    }
  }

  return true;
};

const puzzle2 = async (file: string): Promise<number> => {
  const input = (await readFile(file, "string")) as string;

  const ranges = getRanges(input);
  const invalidIds: number[] = [];

  for (const [from, to] of ranges) {
    for (let i = from; i <= to; i++) {
      if (!isValidId(i)) {
        invalidIds.push(i);
      }
    }
  }

  return invalidIds.reduce((acc, curr) => acc + curr, 0);
};

export default puzzle2;
