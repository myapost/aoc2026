import readFile from "utils/readFile";

const puzzle2 = async (file: string): Promise<number> => {
  const ids = ((await readFile(file)) as string[]).map(Number).sort();

  const histogram = new Map<number, number>();
  for (const id of ids) {
    histogram.set(id, (histogram.get(id) ?? 0) + 1);
  }

  const sortedMap = new Map(
    [...histogram].sort(([_, countA], [__, countB]) => countB - countA),
  );

  return Array.from(sortedMap.keys())
    .slice(sortedMap.size - 3, sortedMap.size)
    .reduce((acc, curr) => acc * curr, 1);
};

export default puzzle2;
