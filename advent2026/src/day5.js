import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

const operations = {
  Multiply: (a, b) => a * b,
  Divide: (a, b) => Math.floor(a / b),
  Append: (a, b) => a * 10 + b,
  Replace: (a, b, c) => Number(String(a).replaceAll(String(b), String(c))),
  Octal: (a) => parseInt(String(a), 8),
  Backspace: (a) => Math.floor(a / 10)
};

function part1(config) {
  let answer = 0;
  const correctAnswer = [undefined];

  console.log(`Part 1: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function part2(config) {
  let answer = 0;
  const correctAnswer = [undefined];

  console.log(`Part 2: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let inputFile = `${dataDir}\\d5_input.txt`;
  inputFile = `${baseDir}\\data\\test.txt`;

  console.log("Input File: " + inputFile);
  const lines = tools
    .readFileFromLocal(inputFile)
    .split(/\r?\n/)
    .filter((x) => x);
  if (lines[lines.length - 1].length == 0) lines.pop();

  const config = {
    raw: lines,
  };

  part1({ ...config });
  part2({ ...config });
}

main();



console.log(operations.Append(12, 3));
console.log(operations.Replace(123, 2, 9));
console.log(operations.Octal(123));
console.log(operations.Backspace(123));
console.log(operations.Multiply(12, 3));
console.log(operations.Divide(11, 3));
