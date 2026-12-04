import readFile from "utils/readFile";

const PERIOD = "roygbv";
// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
const findDistance = (char: string, pos: number): number => {
  for (let d = 1; d <= PERIOD.length; d++) {
    if (PERIOD[(pos + d) % PERIOD.length] === char) {
      return d;
    }
  }
  throw new Error(`invalid color: ${char}`);
};

const countTotalDistance = (program: string[]): number => {
  let pos = 0;
  for (const char of program) {
    pos += findDistance(char, pos);
  }
  return pos;
};

// it will maximize the distance between the colors
const rearrangeColorInput = (program: string[]): string[] => {
  // it is a greedy simple algorithm that will maximize the distance between the colors
  // since we know that we have a fixed length of pattern
  // consisting of specific chars we know that

  // r > v > b > g > y > o

  // first we are going to measure the occurences of each letter
  // in the program and while each letter has occurence and according to it's
  // position in the pattern we can determine it's final position in the rearranged program
  // program

  const rearrangedProgram: string[] = [];

  const orderOfColors = [
    PERIOD[0],
    ...Array.from({ length: PERIOD.length - 1 }, (_, i) =>
      PERIOD[PERIOD.length - 1 - i],
    ),
  ];

  // get the occurrences of each letter in the program
  const occurrences = program.reduce(
    (acc, char) => {
      acc[char] = (acc[char] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  for (const color of orderOfColors) {
    for (let i = 0; i < (occurrences[color] ?? 0); i++) {
      rearrangedProgram.push(color);
    }
  }

  return rearrangedProgram;
};

const puzzle2 = async (file: string): Promise<number> => {
  const input = ((await readFile(file, "string")) as string).split("");

  console.log(input);

  // rearrange color input

  return countTotalDistance(rearrangeColorInput(input));
};

export default puzzle2;
