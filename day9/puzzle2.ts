import readFile from "utils/readFile";
import type { Pos } from "utils/types";
import pointOnEdge from "utils/pointOnEdge";
import pointInPolygonRayCasting from "utils/pointPolygonRayCasting";
import areaBetweenPoints from "utils/areaBetweenPoints";

function isValidPoint(
  p: Pos,
  poly: Pos[],
  cache: Map<string, boolean>
): boolean {
  const key = `${p.x},${p.y}`;
  if (cache.has(key)) return cache.get(key)!;

  const valid = pointOnEdge(p, poly) || pointInPolygonRayCasting(p, poly);
  cache.set(key, valid);
  return valid;
}

function validateRectangle(
  x1: number,
  x2: number,
  y1: number,
  y2: number,
  poly: Pos[],
  xCoords: number[],
  yCoords: number[],
  cache: Map<string, boolean>
): boolean {
  // Only check vertices that fall within this rectangle range
  for (const x of xCoords) {
    const isXInRange = x >= x1 && x <= x2;
    if (!isXInRange) continue;

    for (const y of yCoords) {
      const isYInRange = y >= y1 && y <= y2;
      if (!isYInRange) continue;
      if (!isValidPoint({ x, y }, poly, cache)) {
        return false;
      }
    }
  }
  return true;
}

const puzzle2 = async (file: string): Promise<number> => {
  const input = (await readFile(file)) as string[];

  const points: Pos[] = [];

  for (const line of input) {
    const [part1, part2] = line.split(",").map(Number);
    points.push({ x: part1, y: part2 });
  }

  const xCoords = [...new Set(points.map((p) => p.x))].sort((a, b) => a - b);
  const yCoords = [...new Set(points.map((p) => p.y))].sort((a, b) => a - b);

  const cache = new Map<string, boolean>();

  // Create array of rectangle candidates with their areas
  const rectangles: Array<{
    x1: number;
    x2: number;
    y1: number;
    y2: number;
    area: number;
  }> = [];

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const p1 = points[i];
      const p2 = points[j];

      const x1 = Math.min(p1.x, p2.x);
      const x2 = Math.max(p1.x, p2.x);
      const y1 = Math.min(p1.y, p2.y);
      const y2 = Math.max(p1.y, p2.y);

      const area = areaBetweenPoints({ x: x1, y: y1 }, { x: x2, y: y2 });

      rectangles.push({ x1, x2, y1, y2, area });
    }
  }

  // Sort by area descending
  rectangles.sort((a, b) => b.area - a.area);

  let maxArea = -Infinity;

  for (const rect of rectangles) {
    if (rect.area <= maxArea) break;

    // Check only vertices within rectangle bounds (not all points!)
    if (
      validateRectangle(
        rect.x1,
        rect.x2,
        rect.y1,
        rect.y2,
        points,
        xCoords,
        yCoords,
        cache
      )
    ) {
      maxArea = rect.area;
    }
  }

  return maxArea;
};

export default puzzle2;
