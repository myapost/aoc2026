import readFile from "utils/readFile";

const toggleLight = (light: string): string => {
  return light === "." ? "#" : ".";
};
function applyButtonPress(state: string, lightsToToggle: number[]): string {
  const lights = state.split("");

  for (const lightIdx of lightsToToggle) {
    if (lightIdx >= 0 && lightIdx < lights.length) {
      lights[lightIdx] = toggleLight(lights[lightIdx]);
    }
  }

  return lights.join("");
}

const processMachine = (
  initialLightsState: string,
  lightsGoal: string,
  buttonWiring: number[][]
): number => {
  if (initialLightsState === lightsGoal) {
    return 0;
  }

  // BFS to find shortest path
  const queue: Array<{ state: string; presses: number }> = [
    { state: initialLightsState, presses: 0 },
  ];

  const visited = new Set<string>();
  visited.add(initialLightsState);

  while (queue.length > 0) {
    const { state, presses } = queue.shift()!;

    // Try pressing each button
    for (let buttonIdx = 0; buttonIdx < buttonWiring.length; buttonIdx++) {
      const newState = applyButtonPress(state, buttonWiring[buttonIdx]);

      if (newState === lightsGoal) {
        return presses + 1;
      }

      if (!visited.has(newState)) {
        visited.add(newState);
        queue.push({ state: newState, presses: presses + 1 });
      }
    }
  }

  return -1;
};

const puzzle1 = async (file: string): Promise<number> => {
  const machines = (await readFile(file)) as string[];
  let totalPresses = 0;

  for (const machine of machines) {
    console.log("\n----Processing Machine----");
    console.log("machine:", machine);

    const goalMatch = machine.match(/\[((?:\.|\#)+)\]/);
    const lightsGoal = goalMatch ? goalMatch[1] : null;

    // Parse buttons: (0,2,3,4) (2,3) (0,4) etc
    const buttonMatches = machine.match(/\(([0-9,\s]+)\)/g);
    const buttonWiring = buttonMatches
      ? buttonMatches.map((match) =>
          match
            .slice(1, -1) // Remove parentheses
            .split(",")
            .map((x) => parseInt(x.trim(), 10))
        )
      : [];

    if (!lightsGoal || buttonWiring.length === 0) {
      continue;
    }

    const initialState = ".".repeat(lightsGoal.length);
    const presses = processMachine(initialState, lightsGoal, buttonWiring);

    if (presses !== -1) {
      totalPresses += presses;
    } else {
      console.log(`No solution\n`);
    }
  }

  console.log("Total presses:", totalPresses);
  return totalPresses;
};

export default puzzle1;
