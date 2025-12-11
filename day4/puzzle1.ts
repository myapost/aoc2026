import readFile from "utils/readFile";
import isInBounds from "utils/isInBounds";
import { eightDirections } from "constants.ts";
const isRollOfPaper = "@";

// check all 8 directions to find out if there are fewer than 4 rolls of paper adjacent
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

const puzzle1 = async (file: string): Promise<number> => {
  const grid = (await readFile(file, "2d")) as string[][];
  const mark = "X";
  const clonedGrid = grid.map((row) => row.slice());

  let countRolls = 0;
  for (const [rowIdx, row] of grid.entries()) {
    for (const [cellIdx, cell] of row.entries()) {
      if (cell === isRollOfPaper) {
        if (canBeAccessed(cellIdx, rowIdx, grid)) {
          countRolls++;
          clonedGrid[rowIdx][cellIdx] = mark;
        }
      }
    }
  }

  return countRolls;
};

export default puzzle1;
