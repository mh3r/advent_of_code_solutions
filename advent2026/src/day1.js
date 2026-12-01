import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

function part1(input) {
  let answer = 1;
  const correctAnswer = [186276, 108962172];
 
  for (let i = 0; i < 3; i++) {
    answer *= Number(input[i][0]);
  }

  console.log(`Part 1: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function part2(input) {
  let answer = 1;
  const correctAnswer = [193050, 7919340];

  for (let i = input.length -1; i >= input.length - 3; i--) {
    answer *= Number(input[i][0]);
  }

  console.log(`Part 2: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function processNumbers(input) {
  const counts = new Map();

  input.forEach((item) => {
    counts.set(item, (counts.get(item) || 0) + 1);
  });
 
  const retval = [...counts.entries()];
  retval.sort((a, b) => b[1] - a[1]);

  return retval;
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let inputFile = `${dataDir}\\d1_input.txt`;
  inputFile = `${baseDir}\\data\\test.txt`;

  console.log("Input File: " + inputFile);
  const lines = tools
    .readFileFromLocal(inputFile)
    .split(/\r?\n/)
    .filter((x) => x);
  if (lines[lines.length - 1].length == 0) lines.pop();

  const processed = processNumbers(lines);

  const config = {
    raw: lines,
    processed: processed,
  };

  part1([...config.processed]);
  part2([...config.processed]);
}

main();
