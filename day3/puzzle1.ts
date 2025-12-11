import readFile from "utils/readFile";

const getPairOfBatteries = (bank: string): number[] => {
  // run through the bank string to find a pair of batteries that sum to 2025
  const batteryValues = bank.split("").map((val) => parseInt(val, 10));
  const batteryPairs: number[] = [];

  for (let i = 0; i < batteryValues.length; i++) {
    for (let j = i + 1; j < batteryValues.length; j++) {
      batteryPairs.push(
        parseInt([batteryValues[i], batteryValues[j]].join(""), 10)
      );
    }
  }

  return batteryPairs;
};

const puzzle1 = async (file: string): Promise<number> => {
  const banks = (await readFile(file)) as string[];
  let batteryPairMaxSum = 0;
  for (const bank of banks) {
    const batteryPairs = getPairOfBatteries(bank);
    batteryPairMaxSum = batteryPairMaxSum + Math.max(...batteryPairs);
  }
  return batteryPairMaxSum;
};

export default puzzle1;
