import readFile from "utils/readFile";
import DSU from "utils/DSU";
import pairs2D from "utils/pairs2D";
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

const areAllConnected = (dsu: DSU, totalPoints: number): boolean => {
  // check if all points are connected
  // in order for all to be connected they should have the same root
  // here we check randomly one root (the root of point 0)
  // and check if all other points are connected to that root
  const rootToCheck = dsu.find(0);
  for (let i = 1; i < totalPoints; i++) {
    const idxRoot = dsu.find(i);
    if (idxRoot !== rootToCheck) {
      return false;
    }
  }
  return true;
};

// const pairs = (points: Point3D[]): [Point3D, Point3D][] => {
//   const result: [Point3D, Point3D][] = [];

//   for (let i = 0; i < points.length; i++) {
//     for (let j = i + 1; j < points.length; j++) {
//       const pointA = points[i];
//       const pointB = points[j];
//       result.push([pointA, pointB]);
//     }
//   }

//   return result;
// };

const puzzle2 = async (file: string): Promise<number> => {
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

  const pointPairs = pairs2D<Point3D>(points);

  // sort by distance
  pointPairs.sort((a, b) => {
    const distA = euclideanDistance(a[0], a[1]);
    const distB = euclideanDistance(b[0], b[1]);
    return distA - distB;
  });

  // Create a map of point to index for quick lookup
  const pointToIndex = new Map<string, number>();
  for (let i = 0; i < points.length; i++) {
    pointToIndex.set(`${points[i].x},${points[i].y},${points[i].z}`, i);
  }

  const dsu = new DSU(pointPairs);

  for (const pair of pointPairs) {
    // connect pairs until all points are connected
    const [p1, p2] = pair;
    const idx1 = pointToIndex.get(`${p1.x},${p1.y},${p1.z}`)!;
    const idx2 = pointToIndex.get(`${p2.x},${p2.y},${p2.z}`)!;

    dsu.union(idx1, idx2);

    if (areAllConnected(dsu, points.length)) {
      return p1.x * p2.x;
      break;
    }
  }
  return 1;
};

export default puzzle2;
