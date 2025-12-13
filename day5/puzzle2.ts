import readFile from "utils/readFile";
import isRangeOverlap from "utils/isRangeOverlap";
const puzzle2 = async (file: string): Promise<number> => {
  const input = (await readFile(file, "string")) as string;
  const [freshRangesStr] = input.split(/\r?\n\r?\n/);

  const freshRanges = freshRangesStr
    .split(/\r?\n/)
    .map((line) => line.split("-").map((num) => parseInt(num.trim(), 10)));

  // Merge overlapping ranges
  const sorted = freshRanges.sort((a, b) => a[0] - b[0]);
  const merged: number[][] = [];

  for (const [start, end] of sorted) {
    if (merged.length === 0) {
      merged.push([start, end]);
    } else {
      const last = merged.at(-1)!;
      if (isRangeOverlap([start, end], last)) {
        // Overlapping or touching, merge
        last[1] = Math.max(last[1], end);
      } else {
        // No overlap, add new range
        merged.push([start, end]);
      }
    }
  }

  // Count IDs in merged ranges
  let countFreshIds = 0;
  for (const [start, end] of merged) {
    countFreshIds += end - start + 1;
  }

  return countFreshIds;
};

export default puzzle2;
