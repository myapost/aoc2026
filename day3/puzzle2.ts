import readFile from "utils/readFile";

interface Vertex {
  x: number;
  y: number;
}

interface SQUARE {
  vertex1: Vertex;
  vertex2: Vertex;
  vertex3: Vertex;
  vertex4: Vertex;
  area: number;
}

const TREE = "#";

// Calculates the straight-line Euclidean distance between two vertices
const euclideanDist = (a: Vertex, b: Vertex): number => {
  return Math.hypot(b.x - a.x, b.y - a.y);
};

// Computes the square's area from two adjacent vertices (Area = side²)
const calculateSquareArea = (vertex1: Vertex, vertex2: Vertex): number => {
  const side = euclideanDist(vertex1, vertex2);
  // Math.round removes tiny floating-point inaccuracies from Math.hypot
  return Math.round(side * side);
};

// Checks whether a vertex falls within the valid row and column bounds of the grid
const isInsideGrid = (p: Vertex, map: string[]): boolean => {
  return p.y >= 0 && p.y < map.length && p.x >= 0 && p.x < map[p.y].length;
};

// Verifies that all four corners are inside the grid, contain trees,
// and form a valid square (4 equal sides + 2 equal diagonals)
const isValidSquare = (
  p1: Vertex,
  p2: Vertex,
  p3: Vertex,
  p4: Vertex,
  map: string[],
): boolean => {
  // 1. Check bounds first so map[y][x] never accesses out-of-range indices
  if (
    !isInsideGrid(p1, map) ||
    !isInsideGrid(p2, map) ||
    !isInsideGrid(p3, map) ||
    !isInsideGrid(p4, map)
  ) {
    return false;
  }

  // 2. Verify that every corner has a tree
  if (
    map[p1.y][p1.x] !== TREE ||
    map[p2.y][p2.x] !== TREE ||
    map[p3.y][p3.x] !== TREE ||
    map[p4.y][p4.x] !== TREE
  ) {
    return false;
  }

  // 3. Verify equal side lengths and diagonals
  const side1 = euclideanDist(p1, p2);
  const side2 = euclideanDist(p2, p3);
  const side3 = euclideanDist(p3, p4);
  const side4 = euclideanDist(p4, p1);

  const diag1 = euclideanDist(p1, p3);
  const diag2 = euclideanDist(p2, p4);

  return (
    side1 > 0 &&
    side1 === side2 &&
    side2 === side3 &&
    side3 === side4 &&
    diag1 === diag2
  );
};

const puzzle2 = async (file: string): Promise<number> => {
  const map = (await readFile(file)) as string[];
  const squares = new Set<SQUARE>();

  // Algorithm to find all axis-aligned and rotated squares without duplicates:
  // 1. Scan every cell to use each tree as the top-most anchor corner (p1).
  // 2. Step outward using grid offsets (dx, dy) to define the adjacent corner (p2).
  //    - dy = 0 checks standard axis-aligned squares.
  //    - dy > 0 checks tilted/rotated squares.
  // 3. Rotate the (dx, dy) vector by 90° twice to locate p3 and p4.
  // 4. Skip any candidate where a corner falls out of bounds or lacks a tree.
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i].length; j++) {
      if (map[i][j] === TREE) {
        const p1: Vertex = { x: j, y: i };

        // Try all possible horizontal (dx) and vertical (dy) step offsets from p1
        for (let dx = 1; dx < map[i].length; dx++) {
          for (let dy = 0; dy < map.length; dy++) {
            const p2 = { x: p1.x + dx, y: p1.y + dy };
            const p3 = { x: p1.x + dx - dy, y: p1.y + dy + dx };
            const p4 = { x: p1.x - dy, y: p1.y + dx };

            // Skip invalid or out-of-bounds candidates
            if (!isValidSquare(p1, p2, p3, p4, map)) continue;

            squares.add({
              vertex1: p1,
              vertex2: p2,
              vertex3: p3,
              vertex4: p4,
              area: calculateSquareArea(p1, p2),
            });
          }
        }
      }
    }
  }

  return squares.size;
};

export default puzzle2;
