import readFile from "utils/readFile";
import transposeMatrix from "utils/transposeMatrix";

const puzzle1 = async (file: string): Promise<number> => {
  const input = (await readFile(file, "array")) as string[];

  const mathOps = input.at(-1)?.match(/[\+\-\*\/]/g) || [];

  const numbers: number[][] = [];

  // we want to split each column into its own array
  // each line is splitted by multiple spaces
  for (let i = 0; i < input.length - 1; i++) {
    // ignore last line
    if (i === input.length - 1) continue;
    const line = input[i].split(/\s+/).filter((val) => val.length > 0);
    numbers.push(line.map((num) => parseInt(num, 10)));
  }

  const transposedNumbers = transposeMatrix(numbers);

  let grandTotal = 0;
  // now we can perform the operations column by column
  for (let col = 0; col < transposedNumbers.length; col++) {
    const nums = transposedNumbers[col];
    const op = mathOps[col];

    let result = 0;
    // perform the operation on nums
    result = result + nums[0];
    for (let i = 1; i < nums.length; i++) {
      switch (op) {
        case "+":
          result += nums[i];
          break;
        case "*":
          result *= nums[i];
          break;
        default:
          console.warn(`Unknown operation: ${op}`);
      }
    }

    grandTotal += result;
  }
  return grandTotal;
};

export default puzzle1;
