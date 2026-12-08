import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

function shortestSequence(input) {
  let retval = 1;
  input = input.replaceAll("?", " ");
  for (let i = 1; i <= input.length; i++) {
    const stringChunks = splitIntoChunks(input, i);
    if (canCreateSequence(stringChunks)) {
      retval = i;
      break;
    }
  }
  retval = Math.min(retval, input.length);

  return retval;
}

function canCreateSequence(chunks) {
  let retval = true;

  for (let i = 0; i < chunks[0].length; i++) {
    let charCrossSections = "";
    for (let j = 0; j < chunks.length; j++) {
      charCrossSections += chunks[j][i];
    }
    const uniqueCharacterCount = new Set(charCrossSections.replaceAll(" ", ""))
      .size;
    if (uniqueCharacterCount > 1) {
      retval = false;
      break;
    }
  }

  return retval;
}

function splitIntoChunks(str, chunkSize) {
  const result = [];

  for (let i = 0; i < str.length; i += chunkSize) {
    result.push(str.slice(i, i + chunkSize));
  }

  if (result.length > 0) {
    const last = result[result.length - 1];
    result[result.length - 1] = last.padEnd(chunkSize, " ");
  }

  return result;
}

function part1(config) {
  let answer = 0;
  const correctAnswer = [7971];

  for (let line of config.raw) {
    const tmp = shortestSequence(line);
    // console.log(` ${line} -> ${tmp}`);
    answer += tmp;
  }

  console.log(`Part 1: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function part2(config) {
  let answer = 0;
  const correctAnswer = [1655];

  let line = config.raw.join("");

  answer = shortestSequence(line);

  console.log(`Part 2: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let inputFile = `${dataDir}\\d4_input.txt`;
//   inputFile = `${baseDir}\\data\\test.txt`;

  console.log("Input File: " + inputFile);
  const lines = tools
    .readFileFromLocal(inputFile)
    .split(/\r?\n/)
    .filter((x) => x);
  if (lines[lines.length - 1].length == 0) lines.pop();

  const config = {
    raw: lines,
  };

  //   part1({ ...config });
  part2({ ...config });
}

main();
