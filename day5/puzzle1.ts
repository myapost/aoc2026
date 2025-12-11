import readFile from "utils/readFile";

const puzzle1 = async (file: string): Promise<number> => {
  const input = (await readFile(file, "string")) as string;

  const [freshRangesStr, idsStr] = input.split("\n\n");

  const freshRanges = freshRangesStr
    .split("\n")
    .map((line) => line.split("-").map((num) => parseInt(num.trim(), 10)));

  const ids = idsStr.split("\n").map((num) => parseInt(num.trim(), 10));

  let countFreshIds = 0;
  for (const id of ids) {
    // check if id is fresh
    let isFresh = false;
    for (const [start, end] of freshRanges) {
      if (id >= start && id <= end) {
        isFresh = true;
        break;
      }
    }
    if (isFresh) {
      countFreshIds++;
    }
  }
  return countFreshIds;
};

export default puzzle1;
