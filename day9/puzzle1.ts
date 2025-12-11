import readFile from "utils/readFile";
import type { Pos } from "utils/types";
import pairs from "utils/pairs2D";
import areaBetweenPoints from "utils/areaBetweenPoints";

const puzzle1 = async (file: string): Promise<number> => {
  const input = (await readFile(file)) as string[];

  const points: Pos[] = [];

  for (const line of input) {
    const [part1, part2] = line.split(",").map(Number);
    points.push({ x: part1, y: part2 });
  }

  const pointPairs = pairs(points);

  // find area between each pair of points and find the maximum area
  let maxArea = -Infinity;
  let maxPair: [Pos, Pos] | null = null;
  for (const [point1, point2] of pointPairs) {
    const area = areaBetweenPoints(point1, point2);
    if (area > maxArea) {
      maxArea = area;
      maxPair = [point1, point2];
    }
  }

  return maxArea;
};

export default puzzle1;
