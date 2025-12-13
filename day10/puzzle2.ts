import readFile from "utils/readFile";
import { spawn } from "child_process";
import * as path from "path";

async function solveMinimum(
  buttonEffects: number[][],
  goals: number[]
): Promise<number | null> {
  return new Promise((resolve, reject) => {
    // Use the venv Python interpreter (Windows path)
    const pythonPath = path.join(__dirname, "../venv/Scripts/python.exe");
    const scriptPath = path.join(__dirname, "z3_solver.py");
    const z3SolverPy = spawn(pythonPath, [scriptPath]);

    let output = "";
    let error = "";

    z3SolverPy.stdout.on("data", (data) => {
      output += data.toString();
    });

    z3SolverPy.stderr.on("data", (data) => {
      error += data.toString();
    });

    z3SolverPy.on("close", (code) => {
      if (code !== 0) {
        console.error("Python error:", error);
        resolve(null);
      } else {
        const result = parseInt(output.trim());
        resolve(result !== -1 ? result : null);
      }
    });

    // Send data as JSON
    z3SolverPy.stdin.write(
      JSON.stringify({
        button_effects: buttonEffects,
        goals: goals,
      })
    );
    z3SolverPy.stdin.end();
  });
}

const puzzle2 = async (file: string): Promise<number> => {
  const machines = (await readFile(file)) as string[];
  let totalPresses = 0;

  for (const machine of machines) {
    const buttonMatches = machine.match(/\(([0-9,\s]*)\)/g);
    const goalsMatch = machine.match(/{([0-9,\s]+)}/);

    if (!buttonMatches || !goalsMatch) continue;

    const buttonEffects = buttonMatches.map((match) =>
      match
        .slice(1, -1)
        .split(",")
        .map((x) => parseInt(x.trim(), 10))
        .filter((x) => !isNaN(x))
    );

    const goals = goalsMatch[1].split(",").map((x) => parseInt(x.trim(), 10));

    const result = await solveMinimum(buttonEffects, goals);

    if (result !== null) {
      totalPresses += result;
    }
  }

  return totalPresses;
};

export default puzzle2;
