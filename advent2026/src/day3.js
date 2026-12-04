import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

function part1(config) {
  let answer = 0;
  const correctAnswer = [292];
  const coords = config.coords;

  const potentialSquares = generatePotentialSquares(coords);

  for (const potentialSquare of potentialSquares) {
    answer += detectSquare(potentialSquare, coords);
  }

  console.log(`Part 1: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function detectSquare(potentialSquare, coords) {
  const [current, deltaCoords] = potentialSquare;
  const [y, x] = current.split("_").map(Number);
  const [dy, dx] = deltaCoords;

  const squareCoords = [
    `${y}_${x}`,
    `${y + dy}_${x + dx}`,
    `${y + dy + dx}_${x + dx - dy}`,
    `${y + dx}_${x - dy}`,
  ];

  return squareCoords.every((coord) => coords.includes(coord)) ? 1 : 0;
}

function generatePotentialSquares(coords, isPart2 = false) {
  const potentialSquare = [];
  const copyCoords = [...coords];
  while (copyCoords.length > 0) {
    const current = copyCoords.shift();
    const [y, x] = current.split("_").map(Number);

    // loop through the rest
    for (const coord of copyCoords) {
      const [dy, dx] = coord.split("_").map(Number);
      if (!isPart2 && dy - y !== 0) {
        continue;
      }
       
        potentialSquare.push([current, [dy - y, dx - x]]);
    
    }
  }

  return potentialSquare;
}

function part2(config) {
  let answer = 0;
  const correctAnswer = [1021];
  const coords = config.coords;

  // TODO 
  // not very efficient .. i basically do the code twice - should put criteria for one rotation 
  const potentialSquares = generatePotentialSquares(coords, true);

  for (const potentialSquare of potentialSquares) {
    answer += detectSquare(potentialSquare, coords);
  }
  answer = answer / 2;
  console.log(`Part 2: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let inputFile = `${dataDir}\\d3_input.txt`;
  // inputFile = `${baseDir}\\data\\test.txt`;

  console.log("Input File: " + inputFile);
  const lines = tools
    .readFileFromLocal(inputFile)
    .split(/\r?\n/)
    .filter((x) => x);
  if (lines[lines.length - 1].length == 0) lines.pop();

  const config = {
    raw: lines,
  };

  const coords = [];
  for (let i = 0; i < config.raw.length; i++) {
    const line = config.raw[i];
    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      if (char === "#") coords.push(`${i}_${j}`);
    }
  }

  config.coords = coords;

  part1({ ...config });
  part2({ ...config });
}

main();
