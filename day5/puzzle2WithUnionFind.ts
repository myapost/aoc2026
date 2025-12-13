import readFile from "utils/readFile";
import isRangeOverlap from "utils/isRangeOverlap";
import DSU from "utils/DSU";

const puzzle2WithUnionFind = async (file: string): Promise<number> => {
  const input = (await readFile(file, "string")) as string;

  const [freshRangesStr] = input.split(/\r?\n\r?\n/);

  const freshRanges = freshRangesStr
    .split(/\r?\n/)
    .map((line) => line.split("-").map((num) => parseInt(num.trim(), 10)));

  // algorithm idea:
  // find overlapping ranges and get the minimum left and maximum right
  // find non overlapping ranges
  // then to answer how many are considered to be fresh
  // for non overlapping ranges --> right edge - left edge + 1
  // for overlapping ranges --> right max - left min + 1

  // Union-Find structure to group overlapping ranges
  const dsu = new DSU(freshRanges);

  // Find overlapping ranges and union them
  for (let i = 0; i < freshRanges.length; i++) {
    for (let j = i + 1; j < freshRanges.length; j++) {
      if (isRangeOverlap(freshRanges[i], freshRanges[j])) {
        dsu.union(i, j);
      }
    }
  }

  // Group ranges by their root parent
  const overlappingGroups = new Map<number, number[][]>();
  freshRanges.forEach((range, idx) => {
    const root = dsu.find(idx);
    if (!overlappingGroups.has(root)) {
      overlappingGroups.set(root, []);
    }
    overlappingGroups.get(root)!.push(range);
  });

  let countFreshIds = 0;
  for (const groupRanges of overlappingGroups.values()) {
    countFreshIds +=
      Math.max(...groupRanges.flat()) - Math.min(...groupRanges.flat()) + 1;
  }
  return countFreshIds;
};

export default puzzle2WithUnionFind;
