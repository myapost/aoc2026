import readFile from "utils/readFile";
import DSU from "utils/DSU";
interface Point3D {
  x: number;
  y: number;
  z: number;
}

const euclideanDistance = (p1: Point3D, p2: Point3D): number => {
  return Math.sqrt(
    Math.pow(p2.x - p1.x, 2) +
      Math.pow(p2.y - p1.y, 2) +
      Math.pow(p2.z - p1.z, 2)
  );
};

const NUM_OF_CONNECTIONS = 1000;

const pairs = (points: Point3D[]): [Point3D, Point3D][] => {
  const result: [Point3D, Point3D][] = [];

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const pointA = points[i];
      const pointB = points[j];
      result.push([pointA, pointB]);
    }
  }

  return result;
};
const puzzle1 = async (file: string): Promise<number> => {
  const pointsList = (await readFile(file)) as string[];
  const points: Point3D[] = [];
  for (const point of pointsList) {
    const coords = point.split(",").map(Number);
    const point3D: Point3D = {
      x: coords[0],
      y: coords[1],
      z: coords[2],
    };
    points.push(point3D);
  }

  const pointPairs = pairs(points);

  // sort by distance
  pointPairs.sort((a, b) => {
    const distA = euclideanDistance(a[0], a[1]);
    const distB = euclideanDistance(b[0], b[1]);
    return distA - distB;
  });

  console.log("sorted pointPairs", pointPairs);

  // Create a map of point to index for quick lookup
  const pointToIndex = new Map<string, number>();
  for (let i = 0; i < points.length; i++) {
    pointToIndex.set(`${points[i].x},${points[i].y},${points[i].z}`, i);
  }

  const dsu = new DSU(pointPairs);

  let connectionsUsed = 0;

  // Iterate through sorted pairs and connect them
  for (const [p1, p2] of pointPairs) {
    const idx1 = pointToIndex.get(`${p1.x},${p1.y},${p1.z}`)!;
    const idx2 = pointToIndex.get(`${p2.x},${p2.y},${p2.z}`)!;

    dsu.union(idx1, idx2);
    connectionsUsed++;
    if (connectionsUsed === NUM_OF_CONNECTIONS) {
      break;
    }
  }

  // Find largest groups
  const groupSizes = new Map<number, number>();
  for (let i = 0; i < points.length; i++) {
    const root = dsu.find(i); // Get the root of this element
    groupSizes.set(root, (groupSizes.get(root) || 0) + 1);
  }

  // Find the three largest group sizes
  const sizes = Array.from(groupSizes.values());
  sizes.sort((a, b) => b - a);

  const largestSizes = sizes.slice(0, 3);
  const prodSize = largestSizes.reduce((acc, size) => acc * size, 1);

  return prodSize;
};

export default puzzle1;
