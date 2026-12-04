import readFile from "utils/readFile";

const PERIOD = "roygbv";

const findDistance = (char: string, pos: number): number => {
  for (let d = 1; d <= PERIOD.length; d++) {
    if (PERIOD[(pos + d) % PERIOD.length] === char) {
      return d;
    }
  }
  throw new Error(`invalid color: ${char}`);
};

const puzzle1 = async (file: string): Promise<number> => {
  const input = ((await readFile(file, "string")) as string).split("");

  let pos = 0;

  for (const char of input) {
    pos += findDistance(char, pos);
  }
  return pos;
};

export default puzzle1;
