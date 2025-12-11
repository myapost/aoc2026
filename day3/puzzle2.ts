import readFile from "utils/readFile";

function maxSubsequenceDigits(digits: number[], k: number): number[] {
  const n = digits.length;
  if (k >= n) return [...digits];
  const stack: number[] = [];
  let toRemove = n - k; // how many digits we may discard

  for (let i = 0; i < n; i++) {
    const d = digits[i];
    // while we can pop and doing so yields a larger sequence later, pop
    while (stack.length > 0 && toRemove > 0 && stack[stack.length - 1] < d) {
      stack.pop();
      toRemove--;
    }
    stack.push(d);
  }

  // stack may be longer than k if we never removed enough; take first k
  return stack.slice(0, k);
}

function digitsToNumber(digs: number[]): number {
  let num = 0;
  for (let d of digs) num = num * 10 + d;
  return num;
}

const puzzle2 = async (file: string): Promise<number> => {
  const banks = (await readFile(file)) as string[];
  let batteryPairMaxSum = 0;
  for (const bank of banks) {
    // console.log("bank", bank);
    const twelveBatteryPairs = maxSubsequenceDigits(
      bank.split("").map(Number),
      12
    );
    const batteryMaxNumber = digitsToNumber(twelveBatteryPairs);
    // console.log("batteryMaxNumber", batteryMaxNumber);
    batteryPairMaxSum = batteryPairMaxSum + batteryMaxNumber;
  }
  return batteryPairMaxSum;
};

export default puzzle2;
