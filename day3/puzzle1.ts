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

// this function checks if a square exists in the set of squares
// by checking all the squares and trying to compare the vertices
// if all the vertices of the square are in the same square we return true
const squareExists = (square: SQUARE, squares: Set<SQUARE>): boolean => {
  return true;
};

const countManhattanDistance = (vertex1: Vertex, vertex2: Vertex): number => {
  return Math.abs(vertex2.x - vertex1.x) + Math.abs(vertex2.y - vertex1.y);
};

const puzzle1 = async (file: string): Promise<number> => {
  const map = (await readFile(file)) as string[];

  // save coords of trees in a set
  const trees = new Set<Vertex>();
  const squares = new Set<SQUARE>();

  // in order to find all possible squares of the map we need to follow
  // the following algorithm

  // first for each vertex that contains a tree  we check
  // if there is one more vertex in the same row
  // then we measure the distance between the two vertices
  // then for the distance measured we check if there is one more vertex
  // in the same column where the distance was measured
  // if yes we check the final edge of the row of the column
  // if there is one more Tree vertex
  // there. If yes we have a square. Then we can save the
  // squares in the set

  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i].length; j++) {
      if (map[i][j] === TREE) {
        const tree: Vertex = { x: j, y: i };

        trees.add(tree);

        // check if the row has another tree
        // if yes we check for a square

        for (let k = j + 1; k < map[i].length; k++) {
          if (map[i][k] === TREE) {
            const vertex1: Vertex = { x: j, y: i };
            const vertex2: Vertex = { x: k, y: i };

            const manhattanDistance = countManhattanDistance(vertex1, vertex2);

            // check vertex 3 and 4

            const rowToCheck = i + manhattanDistance;
            if (
              rowToCheck < map.length &&
              map[rowToCheck][j] === TREE &&
              map[rowToCheck][k] === TREE
            ) {
              const vertex3: Vertex = {
                x: j,
                y: rowToCheck,
              };
              const vertex4: Vertex = {
                x: k,
                y: rowToCheck,
              };

              const square: SQUARE = {
                vertex1,
                vertex2,
                vertex3,
                vertex4,
                area: Math.pow(manhattanDistance, 2),
              };
              squares.add(square);
            }
          }
        }
      }
    }
  }

  console.log("Squares: ", squares);
  return squares.size;
};

export default puzzle1;
