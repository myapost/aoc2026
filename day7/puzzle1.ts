import readFile from "utils/readFile";
import isFreeSpace from "utils/isFreeSpace";
import safePushToQueue from "utils/safePushToQueue";
import type { Pos } from "utils/types.ts";

const START = "S";
const SPLITTER = "^";
const BEAM = "|";

const findStart = (grid: string[][]): Pos | null => {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === START) {
        return { x, y };
      }
    }
  }
  return null;
};

const puzzle1 = async (file: string): Promise<number> => {
  const grid = (await readFile(file, "2d")) as string[][];

  const start = findStart(grid);
  if (!start) {
    return 0;
  }
  let splits = 0;

  const beamsQueue: Pos[] = [start];

  while (beamsQueue.length >= 0) {
    const beam = beamsQueue.pop()!;
    if (!beam) {
      break;
    }

    // beam processing logic here
    const cell = grid[beam.y][beam.x];

    if (cell === SPLITTER) {
      const splitOnePos = { x: beam.x - 1, y: beam.y };
      const splitTwoPos = { x: beam.x + 1, y: beam.y };
      if (isFreeSpace(grid, splitOnePos) || isFreeSpace(grid, splitTwoPos)) {
        splits++;
      }
      if (isFreeSpace(grid, splitOnePos)) {
        safePushToQueue(beamsQueue, splitOnePos, grid);
      }
      if (isFreeSpace(grid, splitTwoPos)) {
        safePushToQueue(beamsQueue, splitTwoPos, grid);
      }
      // mark left and right beamsQueue
      if (grid[beam.y][beam.x - 1] !== BEAM) {
        grid[beam.y][beam.x - 1] = BEAM;
      }
      if (grid[beam.y][beam.x + 1] !== BEAM) {
        grid[beam.y][beam.x + 1] = BEAM;
      }
    } else if (cell === BEAM) {
      // continue down
      safePushToQueue(beamsQueue, { x: beam.x, y: beam.y + 1 }, grid);
    } else {
      // continue down
      cell !== START ? (grid[beam.y][beam.x] = BEAM) : null;
      safePushToQueue(beamsQueue, { x: beam.x, y: beam.y + 1 }, grid);
    }
  }

  return splits;
};

export default puzzle1;
