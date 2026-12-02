import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

function part1(config) {
  let answer = 0;
  const correctAnswer = [3585];

  const robotPattern = config.robotPattern;
  const input = config.raw;

  answer = calculateDistance(robotPattern, input);
  console.log(`Part 1: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function part2(config) {
  let answer = 0;
  const correctAnswer = [5977];

  const reorderedInstruction = reOrderInstruction(
    config.robotPattern,
    config.raw,
  );

  answer = calculateDistance(config.robotPattern, reorderedInstruction);

  console.log(`Part 2: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function reOrderInstruction(pattern, instruction) {
  const newPattern = pattern.substring(1) + pattern[0];
  const characterSet = new Set(instruction.split(""));
  let retval = "";

  const valueMap = [];
  for (const char of characterSet) {
    valueMap.push([char, newPattern.indexOf(char)]);
  }
  valueMap.sort((a, b) => b[1] - a[1]);
  let singleOrderedChar = "";
  for (const [char, _] of valueMap) {
    singleOrderedChar += char;
  }

  for (const char of singleOrderedChar) {
    const count = instruction.split("").filter((x) => x === char).length;
    for (let i = 0; i < count; i++) {
      retval += char;
    }
  }

  return retval;
}

function calculateDistance(pattern, instruction) {
  let answer = 0;
  let currentCursor = 0;
  for (const character of instruction) {
    let nextCursor = pattern.indexOf(character);

    if (currentCursor < nextCursor) {
      answer += nextCursor - currentCursor;
    } else if (currentCursor >= nextCursor) {
      answer += pattern.length - currentCursor + nextCursor;
    }
    currentCursor = nextCursor;
  }
  return answer;
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let inputFile = `${dataDir}\\d2_input.txt`;
  //   inputFile = `${baseDir}\\data\\test.txt`;

  console.log("Input File: " + inputFile);
  const lines = tools
    .readFileFromLocal(inputFile)
    .split(/\r?\n/)
    .filter((x) => x);
  if (lines[lines.length - 1].length == 0) lines.pop();

  const robotPattern = "roygbv";

  const config = {
    raw: lines[0],
    robotPattern: robotPattern,
  };

  part1({ ...config });
  part2({ ...config });
}

main();
