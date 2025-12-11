import readFile from "utils/readFile";
import printMap from "utils/printMap";
import isInBounds from "utils/isInBounds";
import { eightDirections } from "constants.ts";

const isRollOfPaper = "@";
const mark = "X";

// check all 8 eightDirections to find out if there are fewer than 4 rolls of paper adjacent
// from current position (x, y)
const canBeAccessed = (x: number, y: number, grid: string[][]): boolean => {
  let rollOfPaperCount = 0;

  for (const [dx, dy] of eightDirections) {
    const newX = x + dx;
    const newY = y + dy;

    if (isInBounds({ x: newX, y: newY }, grid)) {
      if (grid[newY][newX] === isRollOfPaper) {
        rollOfPaperCount++;
      }
    }
  }
  return rollOfPaperCount < 4;
};

const hasAtLeastOneAccessibleRollOfPaper = (
  grid: string[][],
  startPos: number[]
): boolean => {
  for (let [rowIdx, row] of grid.entries()) {
    for (let [cellIdx, cell] of row.entries()) {
      if (cell === isRollOfPaper) {
        if (canBeAccessed(cellIdx, rowIdx, grid)) {
          grid[rowIdx][cellIdx] = mark;
          startPos[0] = cellIdx;
          startPos[1] = rowIdx;
          return true;
        }
      }
    }
  }
  return false;
};

const puzzle2 = async (file: string): Promise<number> => {
  const grid = (await readFile(file, "2d")) as string[][];

  let countRolls = 0;
  let startPos = [0, 0];
  const startTime = performance.now();
  while (hasAtLeastOneAccessibleRollOfPaper(grid, startPos)) {
    countRolls++;
  }

  // printMap(grid);
  const endTime = performance.now();
  const elapsed = endTime - startTime;
  return countRolls;
};

export default puzzle2;
