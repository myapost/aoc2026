import readFile from "utils/readFile";
type Graph = Map<string, string[]>;

const YOU = "you";
const OUT = "out";

const buildGraph = (devices: string[]): Graph => {
  const graph: Graph = new Map();

  for (const device of devices) {
    const [node, devicesList] = device
      .split(": ")
      .filter((x) => x.trim().length > 0);
    const neighbors = devicesList.split(" ").map((d) => d.trim());
    graph.set(node, neighbors);
  }

  return graph;
};

// find all possible paths from YOU to OUT
// we need a dfs here with backtracking and caching
const traverse = (
  graph: Graph,
  currentNode: string,
  targetNode: string
): number => {
  const visited = new Set<string>();

  const dfs = (currentNode: string): number => {
    // exit condition
    if (currentNode === targetNode) {
      return 1;
    }
    visited.add(currentNode);
    let pathCounter = 0;
    const neighbors = graph.get(currentNode) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        pathCounter += dfs(neighbor);
      }
    }
    // backtracking
    visited.delete(currentNode);
    return pathCounter;
  };

  return dfs(currentNode);
};

const puzzle1 = async (file: string): Promise<number> => {
  const input = (await readFile(file)) as string[];

  const graph = buildGraph(input);

  const startNode = graph.get(YOU);
  if (!startNode) {
    console.log("Start node was not found in the graph.");
    return -1;
  }

  console.log("Start node neighbors:", startNode);

  const paths = traverse(graph, YOU, OUT);
  return paths;
};

export default puzzle1;
