import readFile from "utils/readFile";
import type { Pos } from "utils/types";
import * as fs from "fs";

const visualize = async (file: string): Promise<void> => {
  const input = (await readFile(file)) as string[];

  const points: Pos[] = [];

  for (const line of input) {
    const [part1, part2] = line.split(",").map(Number);
    points.push({ x: part1, y: part2 });
  }

  // Find bounds
  let minX = Infinity,
    maxX = -Infinity;
  let minY = Infinity,
    maxY = -Infinity;

  for (const p of points) {
    minX = Math.min(minX, p.x);
    maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y);
    maxY = Math.max(maxY, p.y);
  }

  console.log(`Bounds: X[${minX}, ${maxX}], Y[${minY}, ${maxY}]`);
  console.log(`Width: ${maxX - minX + 1}, Height: ${maxY - minY + 1}`);
  console.log(`Number of vertices: ${points.length}`);

  // Create SVG
  const width = maxX - minX + 100;
  const height = maxY - minY + 100;
  const padding = 50;

  let svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="white"/>
  `;

  // Draw polygon
  let pathData = `M ${points[0].x - minX + padding} ${
    points[0].y - minY + padding
  }`;
  for (let i = 1; i < points.length; i++) {
    pathData += ` L ${points[i].x - minX + padding} ${
      points[i].y - minY + padding
    }`;
  }
  pathData += " Z";

  svg += `<path d="${pathData}" fill="lightblue" stroke="blue" stroke-width="2"/>\n`;

  // Draw vertices
  for (let i = 0; i < points.length; i++) {
    const x = points[i].x - minX + padding;
    const y = points[i].y - minY + padding;
    svg += `  <circle cx="${x}" cy="${y}" r="3" fill="red"/>\n`;
    svg += `  <text x="${x + 5}" y="${y - 5}" font-size="8">${i}</text>\n`;
  }

  svg += `</svg>`;

  fs.writeFileSync("./polygon.svg", svg);
  console.log("Visualization saved to ./polygon.svg");
};

export default visualize;
