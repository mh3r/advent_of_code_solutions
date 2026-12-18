import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

function part1(config) {
  let answer = 0;
  const correctAnswer = ["dceacbed", "nhkbmvwmdwkbmdnh"];

  const [seed, start, length] = [
    config.seed,
    config.passwordStart,
    config.passwordLength,
  ];

  answer = workItout(seed, start, length);

  console.log(`Part 1: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function workItout(seed, start, length) {
  let tmpSeed = seed;

  for (let i = 0; ; i++) {
    const plucked = tmpSeed.slice(i, 2 * i + 1);
    tmpSeed += [...plucked].reverse().join("");

    if (tmpSeed.length >= start + length) {
      //   console.log(tmpSeed);
      return tmpSeed.slice(start - 1, start - 1 + length);
    }
  }
}

function part2(config) {
  let answer = 0;
  const correctAnswer = [undefined];

  // Todo
  // need to redo part 1 to always trim the head and reduce the start  accordingly

  console.log(`Part 2: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let inputFile = `${dataDir}\\d8_input.txt`;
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

  config.seed = lines[0].split(": ")[1].trim();
  config.passwordStart = Number(lines[1].split(": ")[1]);
  config.passwordLength = Number(lines[2].split(": ")[1]);

  part1({ ...config });
  part2({ ...config });
}

main();
