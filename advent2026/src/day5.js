import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

const Operation = {
  MULTIPLY: "Multiply",
  DIVIDE: "Divide",
  APPEND: "Append",
  REPLACE: "Replace",
  OCTAL: "Octal",
  BACKSPACE: "Backspace",
};

const operations = {
  [Operation.MULTIPLY]: (a, b) => a * b,
  [Operation.DIVIDE]: (a, b) => Math.floor(a / b),
  [Operation.APPEND]: (a, b) => a * 10 + b,
  [Operation.REPLACE]: (a, b) =>
    Number(String(a).replaceAll(String(b)[0], String(b[1]))),
  [Operation.OCTAL]: (a, _) => Number(a.toString(8)),
  [Operation.BACKSPACE]: (a, _) => Math.floor(a / 10),
};

function part1(config) {
  let answer = 0;
  const correctAnswer = [18827, 4268];

  const permutations = permuteAll(config.problems.length, 3);
  const answerSet = calculateAnswer(config.problems, permutations);
  console.log(answerSet);
  answer = Array.from(answerSet).reduce((a, b) => a + b, 0);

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

function calculateAnswer(problems, permutations) {
  const answerSet = new Set();

  for (const permutation of permutations) {
    let value = 0;

    for (const index of permutation) {
      const problem = problems[index];
      const tmpValue = operations[problem.operation](value, problem.input);
      if (Math.floor(tmpValue / 10 ** 3) < 10) {
        value = tmpValue;
      }
    }
    answerSet.add(value);
  }
  return answerSet;
}

function permuteAll(dataSize, chunkSizes) {
  const result = [];
  for (let i = 1; i <= chunkSizes; i++) {
    result.push(...permute(dataSize, i));
  }
  // idk premute (0,x) will have infinite loop coz the comparison is done for newhead.length === length as opposed to leftover === 0
  result.push([]);
  return result;
}

function permute(dataSize, chunkSize) {
  const result = [];
  const primer = [
    {
      pool: [...Array(dataSize).keys()],
      length: chunkSize,
      head: [],
    },
  ];

  while (primer.length > 0) {
    const { pool, length, head } = primer.pop();
    for (let i = 0; i < pool.length; i++) {
      //   const newPool = pool.slice(0, i).concat(pool.slice(i + 1));
      const newHead = head.concat(pool[i]);
      if (newHead.length === length) {
        result.push(newHead);
      } else {
        primer.push({ pool, length, head: newHead });
      }
    }
  }

  return result;
}

function prepareData(data) {
  const problems = [];
  const OCT = "oct";
  const BACK = "bksp";
  const mult = "*";
  const div = "/";
  const replace = "->";
  const instructions = data.replaceAll("[", "").replaceAll("]", "").split(" ");

  for (const instruction of instructions) {
    let operation = null;
    let input = null;

    if (instruction.includes(BACK)) {
      operation = Operation.BACKSPACE;
      problems.push({ operation, input, instruction });
      continue;
    }

    if (instruction.includes(OCT)) {
      operation = Operation.OCTAL;
      problems.push({ operation, input, instruction });
      continue;
    }
    if (instruction.includes(mult)) {
      operation = Operation.MULTIPLY;
      input = Number(instruction.replaceAll(mult, ""));
      problems.push({ operation, input, instruction });
      continue;
    }
    if (instruction.includes(div)) {
      operation = Operation.DIVIDE;
      input = Number(instruction.replaceAll(div, ""));
      problems.push({ operation, input, instruction });
      continue;
    }
    if (instruction.includes(replace)) {
      operation = Operation.REPLACE;
      input = instruction.split(replace).map(Number);
      problems.push({ operation, input, instruction });
      continue;
    }
    operation = Operation.APPEND;
    input = Number(instruction);
    problems.push({ operation, input, instruction });
  }
  return problems;
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let inputFile = `${dataDir}\\d5_input.txt`;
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

  config.problems = prepareData(config.raw[0]);

  part1({ ...config });
  part2({ ...config });
}

main();
