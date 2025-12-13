// Test shape 4 orientations
const FILLED = "#";
const EMPTY = ".";

const shape = [
  [FILLED, FILLED, FILLED],
  [FILLED, EMPTY, EMPTY],
  [FILLED, FILLED, FILLED],
];

const rotateShape = (shape) => {
  const rows = shape.length;
  const cols = shape[0].length;
  const rotated = Array(cols)
    .fill(null)
    .map(() => Array(rows).fill(EMPTY));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      rotated[c][rows - 1 - r] = shape[r][c];
    }
  }
  return rotated;
};

const flipShape = (shape) => {
  return shape.map((row) => [...row].reverse());
};

const seen = new Set();
const orientations = [];
let current = shape;

for (let flip = 0; flip < 2; flip++) {
  let rotated = current;
  for (let rotation = 0; rotation < 4; rotation++) {
    const key = JSON.stringify(rotated);
    if (!seen.has(key)) {
      seen.add(key);
      orientations.push(rotated.map((row) => row.join("")));
    }
    rotated = rotateShape(rotated);
  }
  current = flipShape(current);
}

console.log("Shape 4 orientations:", orientations.length);
orientations.forEach((o, i) => {
  console.log(`\nOrientation ${i + 1}:`);
  o.forEach((row) => console.log(row));
});
