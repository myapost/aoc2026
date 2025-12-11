import readFile from "utils/readFile";
import transposeMatrix from "utils/transposeMatrix";
import replaceSubString from "utils/replaceSubString";

const MARKER = "@";

const paddingStrategy = (
  str: string,
  originalLineIdx: number,
  opIndex: number,
  marksToAdd: number,
  marker: string = MARKER
): string => {
  if (originalLineIdx > opIndex) {
    // pad at the start
    return marker.repeat(marksToAdd) + str;
  }

  return str + marker.repeat(marksToAdd);
};

const puzzle2 = async (file: string): Promise<number> => {
  const input = (await readFile(file, "array")) as string[];

  const numbers: number[][] = [];
  let grandTotal = 0;

  // Last line contains operators
  const operatorLine = input.at(-1)!;
  const operators: { char: string; index: number }[] = [];

  // Find operator positions
  for (let i = 0; i < operatorLine.length; i++) {
    if (operatorLine[i] === "+" || operatorLine[i] === "*") {
      operators.push({ char: operatorLine[i], index: i });
    }
  }

  // we want to split each column into its own array
  // each line is splitted by multiple spaces
  for (let i = 0; i < input.length - 1; i++) {
    // ignore last line
    if (i === input.length - 1) continue;
    const line = input[i].split(/\s+/).filter((val) => val.length > 0);
    numbers.push(line.map((num) => parseInt(num, 10)));
  }

  const transposedNumbers = transposeMatrix(numbers);

  for (let idx = 0; idx < transposedNumbers.length; idx++) {
    let rowValues: number[] = transposedNumbers[idx];
    const op = operators[idx];

    // algo idea
    // for the array of row values find the largest value and make  all
    // other values of equal length. in order to do this convert them to strings
    // and append zeros,
    // then split again and read each array from top to bottom performing the math operations

    const strValues = rowValues.map((num) => num.toString());
    const maxLength = Math.max(...strValues.map((str) => str.length));
    const adjustedValues = strValues.map((str, idx) => {
      const marksToAdd = maxLength - str.length;

      // padding strategy needs to be improved
      // we should find if the available space in the input is before or
      // after the number and pad accordingly
      // we are in transposed view so the row is column in original view
      // so we can find the position of the number in the original input

      const originalLineIdx = input[idx].indexOf(str);

      // idea: mark the number already found in the original line
      // in order to avoid issues with same numbers in the line in next iteration
      // replace all chars of str with '#""
      // the results are not affected as we work on copies of the strings

      for (let charIdx = 0; charIdx < str.length; charIdx++) {
        input[idx] = replaceSubString(
          input[idx],
          originalLineIdx,
          str.length,
          MARKER
        );
      }

      // we can check if the index of the number in original line
      // compared to operator position is empty
      // then we can decide where to pad

      return paddingStrategy(str, originalLineIdx, op.index, marksToAdd);
    });

    const newValues = adjustedValues.map((str) => {
      return str.split("");
    });

    const reversedTransposed = transposeMatrix(newValues).reverse();

    const transformedValues: number[][] = [];

    for (let i = 0; i < reversedTransposed.length; i++) {
      const newRow: number[] = [];
      for (let j = 0; j < reversedTransposed[i].length; j++) {
        const num = reversedTransposed[i][j];
        if (num !== "@") {
          newRow.push(num);
        }
      }
      transformedValues.push(newRow);
    }

    const transposedAdjusted = transformedValues
      .map((row) => row.join(""))
      .map(Number);

    let result = op.char == "+" ? 0 : 1;
    for (let i = 0; i < transposedAdjusted.length; i++) {
      switch (op.char) {
        case "+":
          result += transposedAdjusted[i];
          break;
        case "*":
          result *= transposedAdjusted[i];
          break;
        default:
          console.warn(`Unknown operation: ${op}`);
      }
    }

    grandTotal += result;
  }

  return grandTotal;
};

export default puzzle2;
