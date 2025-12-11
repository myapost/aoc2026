import readFile from "utils/readFile";
import { type Graph } from "utils/types";

const YOU = "svr";
const OUT = "out";
const TARGET_NODES = ["dac", "fft"];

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

const isValidPath = (visited: Set<string>): boolean => {
  const numOfTargetsVisited = TARGET_NODES.filter((targetNode) =>
    visited.has(targetNode)
  ).length;

  const areAllTargetsVisited = TARGET_NODES.length === numOfTargetsVisited;

  return areAllTargetsVisited;
};

const getTargetVisitedKey = (visited: Set<string>): string => {
  const targetVisitedKey = TARGET_NODES.filter((targetNode) =>
    visited.has(targetNode)
  ).join(",");

  return targetVisitedKey;
};

const traverse = (
  graph: Graph,
  currentNode: string,
  targetNode: string
): number => {
  const memo = new Map<string, number>();
  const visited = new Set<string>();

  const dfs = (currentNode: string): number => {
    const targetVisitedKey = getTargetVisitedKey(visited);
    const key = `${currentNode}|${targetVisitedKey}`;

    if (memo.has(key)) {
      return memo.get(key)!;
    }

    let pathCounter = 0;

    // exit condition
    if (currentNode === targetNode && isValidPath(visited)) {
      memo.set(key, 1);
      return 1;
    }

    visited.add(currentNode);
    const neighbors = graph.get(currentNode) || [];
    for (const neighbor of neighbors) {
      pathCounter += dfs(neighbor);
    }

    // backtracking
    visited.delete(currentNode);
    memo.set(key, pathCounter);
    return pathCounter;
  };

  return dfs(currentNode);
};

const puzzle2 = async (file: string): Promise<number> => {
  const input = (await readFile(file)) as string[];

  const graph = buildGraph(input);

  const startNode = graph.get(YOU);
  if (!startNode) {
    console.log("Start node was not found in the graph.");
    return -1;
  }

  console.log("Start node neighbors:", startNode);

  return traverse(graph, YOU, OUT);
};

export default puzzle2;
