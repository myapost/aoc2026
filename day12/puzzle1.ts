import readFile from "utils/readFile";
import rotateShape from "utils/rotateShape";
import flipShape from "utils/flipShape";

const FILLED = "#";
const EMPTY = ".";

interface Region {
  width: number;
  height: number;
  pQuantity: number[];
}

const CALLS_THRESHOLD = Infinity;
const PRINT_INTERVAL = 100000;

interface Shape {
  idx: number;
  quantity: number;
}

type ShapeSizeMap = Map<number, number>;

type Orientation = string[][][];

const parsePresents = (input: string): Map<number, string[][]> => {
  const presents = new Map<number, string[][]>();
  const presentRegex = /^(\d+):\r?\n((?:[#.]+\r?\n?)+)/gm;
  let match;

  while ((match = presentRegex.exec(input)) !== null) {
    const id = parseInt(match[1]);
    const gridStr = match[2]
      .trim()
      .split(/\r?\n/)
      .filter((line) => line.trim());

    const grid = gridStr.map((line) => line.split(""));
    presents.set(id, grid);
  }

  return presents;
};

const parseRegions = (input: string): Region[] => {
  const regions: Region[] = [];
  const regionRegex = /^(\d+)x(\d+):\s(.+)$/gm;
  let match;

  while ((match = regionRegex.exec(input)) !== null) {
    const width = parseInt(match[1]);
    const height = parseInt(match[2]);
    const pQuantity = match[3].split(/\s+/).map((num) => parseInt(num));

    regions.push({ width, height, pQuantity });
  }

  return regions;
};

const getUniqueOrientations = (shape: string[][]): Orientation => {
  const orientations: Orientation = [];
  const seen = new Set<string>();

  let current = shape;
  for (let flip = 0; flip < 2; flip++) {
    let rotated = current;
    for (let rotation = 0; rotation < 4; rotation++) {
      const key = JSON.stringify(rotated);
      if (!seen.has(key)) {
        seen.add(key);
        orientations.push(rotated.map((row) => [...row]));
      }
      rotated = rotateShape(rotated, EMPTY);
    }
    current = flipShape(current);
  }

  return orientations;
};

const allShapesArePlaced = (remaining: number[]): boolean => {
  return remaining.every((q) => q === 0);
};

const getFittingOrientations = (
  orientations: Orientation,
  region: Region
): number => {
  let fittingOrientations = 0;
  for (const orient of orientations) {
    if (orient.length <= region.height && orient[0].length <= region.width) {
      fittingOrientations++;
    }
  }

  return fittingOrientations;
};

// Use Most-Constrained-Variable (MCV) heuristic to select next shape to place
// that will likely reduce branching factor and speed up calls by failing faster
const getNextShapeIndex = (
  remaining: number[],
  shapeSize: Map<number, number>,
  shapeOrientations?: Map<number, Orientation>,
  region?: Region
): number => {
  let nextShapeIdx = -1;
  let bestScore = Infinity;

  for (let i = 0; i < remaining.length; i++) {
    if (remaining[i] > 0) {
      let score: number;

      if (shapeOrientations && region) {
        const orientations = shapeOrientations.get(i)!;
        let fittingOrientations = getFittingOrientations(orientations, region);
        // Lower score = more constrained = fewer valid orientations = prioritize
        score = fittingOrientations;
      } else {
        // Fallback: larger shapes first (negative size so larger = lower score)
        score = -(shapeSize.get(i) || 0);
      }

      if (score < bestScore) {
        nextShapeIdx = i;
        bestScore = score;
      }
    }
  }
  return nextShapeIdx;
};

const getShapeSizes = (
  shapesToPlace: Array<Shape>,
  presents: Map<number, string[][]>
): ShapeSizeMap => {
  // Pre-compute shape sizes
  const shapeSize = new Map<number, number>();
  for (const { idx } of shapesToPlace) {
    const shape = presents.get(idx)!;
    const size = shape.reduce(
      (a, row) => a + row.filter((c) => c === FILLED).length,
      0
    );
    shapeSize.set(idx, size);
  }
  return shapeSize;
};

// Geometric pruning: space check only (no expensive contiguity check)
const canPossiblyFit = (
  occupied: Set<string>,
  remaining: number[],
  shapeSize: ShapeSizeMap,
  region: Region
): boolean => {
  // Check: Total cells needed vs available
  let cellsNeeded = 0;
  for (let i = 0; i < remaining.length; i++) {
    if (remaining[i] > 0) {
      const size = shapeSize.get(i) || 0;
      cellsNeeded += size * remaining[i];
    }
  }

  const totalCells = region.width * region.height;
  const freeCells = totalCells - occupied.size;

  return cellsNeeded <= freeCells;
};

// Find longest continuous horizontal/vertical line in a shape
const getLongestLineRequirement = (
  shape: string[][]
): { h: number; v: number } => {
  let maxH = 0,
    maxV = 0;

  // Find longest horizontal line in any row
  for (let row of shape) {
    let count = 0;
    for (let cell of row) {
      if (cell === FILLED) {
        count++;
        maxH = Math.max(maxH, count);
      } else {
        count = 0;
      }
    }
  }

  // Find longest vertical line in any column
  for (let col = 0; col < shape[0].length; col++) {
    let count = 0;
    for (let row = 0; row < shape.length; row++) {
      if (shape[row][col] === FILLED) {
        count++;
        maxV = Math.max(maxV, count);
      } else {
        count = 0;
      }
    }
  }

  return { h: maxH, v: maxV };
};

// Check if region has a corridor (contiguous line) for the shape requirement
const hasLineCorridors = (
  region: Region,
  occupied: Set<string>,
  lineReq: { h: number; v: number }
): boolean => {
  // Check horizontal corridors
  for (let row = 0; row < region.height; row++) {
    let freeCells = 0;
    for (let col = 0; col < region.width; col++) {
      const key = `${row},${col}`;
      if (!occupied.has(key)) {
        freeCells++;
        if (freeCells >= lineReq.h) return true;
      } else {
        freeCells = 0;
      }
    }
  }

  // Check vertical corridors
  for (let col = 0; col < region.width; col++) {
    let freeCells = 0;
    for (let row = 0; row < region.height; row++) {
      const key = `${row},${col}`;
      if (!occupied.has(key)) {
        freeCells++;
        if (freeCells >= lineReq.v) return true;
      } else {
        freeCells = 0;
      }
    }
  }

  return false;
};

const getOrientationsThatFit = (
  nextShapeId: number,
  shapeOrientations: Map<number, Orientation>,
  region: Region
) => {
  const orientations = shapeOrientations.get(nextShapeId)!;

  // Heuristic 2: Quick dimension check - any orientation fits in grid dimensions
  const validOrientations: Orientation = [];
  for (const orient of orientations) {
    if (orient.length <= region.height && orient[0].length <= region.width) {
      validOrientations.push(orient);
    }
  }
  if (validOrientations.length === 0) {
    return [];
  }

  return validOrientations;
};

// Returns orientations if valid, null if any heuristic fails
const canPlaceNextShape = (
  nextShapeId: number,
  occupied: Set<string>,
  region: Region,
  presents: Map<number, string[][]>,
  shapeLineReqs: Map<number, { h: number; v: number }>,
  shapeOrientations: Map<number, Orientation>
): Orientation | null => {
  // Heuristic 2: Quick dimension check - any orientation fits in grid dimensions
  const validOrientations = getOrientationsThatFit(
    nextShapeId,
    shapeOrientations,
    region
  );

  if (validOrientations.length === 0) {
    return null;
  }

  // Heuristic 3: Check if shape's longest line can fit in available corridors
  // Use precomputed line requirements instead of recalculating
  const lineReq = shapeLineReqs.get(nextShapeId)!;
  if (!hasLineCorridors(region, occupied, lineReq)) {
    return null;
  }

  return validOrientations;
};

// Mediator function: All heuristics for placing the next shape in one place
// Return both orientations and validation result
const getValidOrientations = (
  nextShapeId: number,
  occupied: Set<string>,
  region: Region,
  presents: Map<number, string[][]>,
  shapeLineReqs: Map<number, { h: number; v: number }>,
  shapeOrientations: Map<number, Orientation>,
  remaining: number[],
  shapeSize: ShapeSizeMap
): Orientation | null => {
  // Heuristic 1: FAST - Check total cells needed vs available (O(remaining.length))
  if (!canPossiblyFit(occupied, remaining, shapeSize, region)) {
    return null;
  }

  // Heuristic 2 & 3: Check next shape's dimensions and corridors
  return canPlaceNextShape(
    nextShapeId,
    occupied,
    region,
    presents,
    shapeLineReqs,
    shapeOrientations
  );
};

const canPlaceShapeAt = (
  shapeHeight: number,
  shapeWidth: number,
  orient: string[][],
  startRow: number,
  startCol: number,
  occupied: Set<string>
): { canPlace: boolean; occupiedCells: [number, number][] } => {
  const occupiedCells: [number, number][] = [];
  let canPlace = true;

  for (let sr = 0; sr < shapeHeight; sr++) {
    for (let sc = 0; sc < shapeWidth; sc++) {
      if (orient[sr][sc] === FILLED) {
        const cellKey = `${startRow + sr},${startCol + sc}`;
        if (occupied.has(cellKey)) {
          canPlace = false;
          break;
        }
        occupiedCells.push([startRow + sr, startCol + sc]);
      }
    }
    if (!canPlace) break;
  }

  return { canPlace, occupiedCells };
};
const canFitAllShapesInRegion = (
  presents: Map<number, string[][]>,
  region: Region
): boolean => {
  const shapesToPlace: Array<Shape> = [];
  for (let i = 0; i < region.pQuantity.length; i++) {
    if (region.pQuantity[i] > 0) {
      shapesToPlace.push({ idx: i, quantity: region.pQuantity[i] });
    }
  }

  let calls = 0;
  let pruned = 0;

  const shapeSize = getShapeSizes(shapesToPlace, presents);

  // Precompute orientations and line requirements for all shapes to avoid recalculation
  const shapeOrientations = new Map<number, Orientation>();
  const shapeLineReqs = new Map<number, { h: number; v: number }>();
  for (const { idx } of shapesToPlace) {
    const shape = presents.get(idx)!;
    shapeOrientations.set(idx, getUniqueOrientations(shape));
    shapeLineReqs.set(idx, getLongestLineRequirement(shape));
  }

  const canPlaceRemainingShapes = (
    occupied: Set<string>,
    remaining: number[]
  ): boolean => {
    calls++;

    // Prevent infinite loops on impossible regions
    if (calls > CALLS_THRESHOLD) {
      return false;
    }

    if (calls % PRINT_INTERVAL === 0) {
      console.log(`  ... ${calls} calls, pruned: ${pruned}`);
    }

    if (allShapesArePlaced(remaining)) {
      return true;
    }

    let nextShapeIdx = getNextShapeIndex(
      remaining,
      shapeSize,
      shapeOrientations,
      region
    );

    if (nextShapeIdx === -1) {
      return true;
    }

    const shapeId = nextShapeIdx;

    // Single mediator for all heuristics with sequential early exits
    const orientations = getValidOrientations(
      shapeId,
      occupied,
      region,
      presents,
      shapeLineReqs,
      shapeOrientations,
      remaining,
      shapeSize
    );

    if (!orientations) {
      pruned++;
      return false;
    }

    for (const orient of orientations) {
      const shapeHeight = orient.length;
      const shapeWidth = orient[0].length;

      for (
        let startRow = 0;
        startRow <= region.height - shapeHeight;
        startRow++
      ) {
        for (
          let startCol = 0;
          startCol <= region.width - shapeWidth;
          startCol++
        ) {
          const { canPlace, occupiedCells } = canPlaceShapeAt(
            shapeHeight,
            shapeWidth,
            orient,
            startRow,
            startCol,
            occupied
          );

          if (!canPlace) continue;

          // Try placing here
          const newOccupied = new Set(occupied);
          occupiedCells.forEach((c) => newOccupied.add(`${c[0]},${c[1]}`));

          const newRemaining = [...remaining];
          newRemaining[shapeId]--;

          if (canPlaceRemainingShapes(newOccupied, newRemaining)) {
            return true;
          }
        }
      }
    }

    return false;
  };

  const initialRemaining = new Array(region.pQuantity.length).fill(0);
  for (const { idx, quantity } of shapesToPlace) {
    initialRemaining[idx] = quantity;
  }

  // console.log(`  Trying with ${region.width}x${region.height} grid...`);
  const result = canPlaceRemainingShapes(new Set<string>(), initialRemaining);
  // console.log(`  Calls: ${calls}, Pruned: ${pruned}`);
  return result;
};

const puzzle1 = async (file: string): Promise<number> => {
  const input = (await readFile(file, "string")) as string;
  const presents = parsePresents(input);
  const regions = parseRegions(input);

  let count = 0;
  for (let i = 0; i < regions.length; i++) {
    const region = regions[i];
    console.log(`Region ${i}: ${region.width}x${region.height}`);

    if (canFitAllShapesInRegion(presents, region)) {
      count++;
      // console.log("✓ Region fits");
    } else {
      // console.log("✗ Region does NOT fit");
    }
  }

  return count;
};

export default puzzle1;
