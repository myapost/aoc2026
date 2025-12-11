import readFile from "utils/readFile";
import isInBounds from "utils/isInBounds";
import isFreeSpace from "utils/isFreeSpace";
import findStart from "utils/findStart";
import type { Pos } from "utils/types.ts";

const START = "S";
const SPLITTER = "^";
const BEAM = "|";

const puzzle2 = async (file: string): Promise<number> => {
  const grid = (await readFile(file, "2d")) as string[][];

  const start = findStart(grid);
  if (!start) {
    return 0;
  }
  let paths = 0;

  const cache = new Map<string, number>();

  const countTimelines = (pos: Pos): number => {
    const key = `${pos.x},${pos.y}`;

    if (cache.has(key)) {
      return cache.get(key)!;
    }

    const below: Pos = { x: pos.x, y: pos.y + 1 };

    if (!isInBounds(below, grid)) {
      // reached the bottom
      cache.set(key, 1);
      return 1;
    }

    const cellBelow = grid[below.y][below.x];
    let result = 0;

    if (cellBelow === SPLITTER) {
      // branch left and right
      const left: Pos = { x: pos.x - 1, y: pos.y + 1 };
      const right: Pos = { x: pos.x + 1, y: pos.y + 1 };

      if (isInBounds(left, grid)) {
        result += countTimelines(left);
      }
      if (isInBounds(right, grid)) {
        result += countTimelines(right);
      }
    } else if (isFreeSpace(grid, below) || cellBelow === BEAM) {
      // continue down
      result = countTimelines(below);
    }

    cache.set(key, result);
    return result;
  };

  paths = countTimelines(start);
  return paths;
};

export default puzzle2;
