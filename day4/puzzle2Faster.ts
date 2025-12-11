import readFile from "utils/readFile";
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

const collectAllAccessibleRollPapers = (grid: string[][]): number[][] => {
  const markBatches: number[][] = [];
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === isRollOfPaper && canBeAccessed(j, i, grid)) {
        markBatches.push([i, j]);
      }
    }
  }
  return markBatches;
};

const puzzle2 = async (file: string): Promise<number> => {
  const grid = (await readFile(file, "2d")) as string[][];

  let countRolls = 0;
  const startTime = performance.now();

  let markBatches = collectAllAccessibleRollPapers(grid);
  while (markBatches.length > 0) {
    markBatches = collectAllAccessibleRollPapers(grid);
    for (const [rowIdx, cellIdx] of markBatches) {
      grid[rowIdx][cellIdx] = mark;
      countRolls++;
    }
  }

  //   printMap(grid);
  const endTime = performance.now();
  return countRolls;
};

export default puzzle2;
