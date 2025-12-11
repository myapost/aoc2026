import readFile from "utils/readFile";

const getRanges = (line: string): number[][] => {
  return line.split(",").map((range) =>
    range
      .trim()
      .split("-")
      .map((val) => Number(val))
  );
};

// made only of some sequence of digits repeated twice.
// So, 55 (5 twice), 6464 (64 twice), and 123123 (123 twice) would all be invalid IDs.
const isValidId = (id: number) => {
  const idStr = id.toString();
  const len = idStr.length;

  const isEven = len % 2 === 0;
  if (!isEven) {
    return true;
  }

  const halfLen = len / 2;
  const firstHalf = idStr.slice(0, halfLen);
  const secondHalf = idStr.slice(halfLen);

  if (firstHalf === secondHalf) {
    return false;
  }

  return true;
};

const puzzle1 = async (file: string): Promise<number> => {
  const input = (await readFile(file, "string")) as string;

  const ranges = getRanges(input);
  const invalidIds: number[] = [];

  for (const [from, to] of ranges) {
    // console.log(
    //   "Checking range:",
    //   from,
    //   "to",
    //   to,
    //   "invalid IDs so far:",
    //   invalidIds
    // );
    for (let i = from; i <= to; i++) {
      if (!isValidId(i)) {
        invalidIds.push(i);
      }
    }
  }

  return invalidIds.reduce((acc, curr) => acc + curr, 0);
};

export default puzzle1;
