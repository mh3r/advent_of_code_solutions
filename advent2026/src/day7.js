import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

function part1(config) {
  let answer = 0;
  const correctAnswer = ["15589,12211"];

  const SHOVEL = "SHOVEL";
  const keyReferences = findReferences(config.instructions, SHOVEL);

  answer = findCoordinates(config.instructions, SHOVEL, keyReferences);

  console.log(`References for ${SHOVEL}:`, keyReferences);
  console.log(`Part 1: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function part2(config) {
  let answer = 0;
  const correctAnswer = [undefined];

  const TARGET = "X";
  const keyReferences = findReferences(config.instructions, TARGET);

  answer = findCoordinates(config.instructions, TARGET, keyReferences);
  console.log(`References for ${TARGET}:`, keyReferences);

  console.log(`Part 2: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function findCoordinates(instructions, term, keyReferences) {
  const shovelCoordinates = instructions.get(term).positions;

  while (shovelCoordinates.length == 0) {
    for (const key of keyReferences) {
      const current = instructions.get(key);

      // IS AT
      if (current.positions.length === 2) {
        continue;
      }

      // FROM
      if (current.references.length === 1) {
        const reference = current.references[0];
        const refObject = instructions.get(reference);

        if (refObject.positions.length === 2) {
          const x = current.offsets[0] + refObject.positions[0];
          const y = current.offsets[1] + refObject.positions[1];
          current.positions.push(x, y);
          console.log(`Updated coordinates for ${key}:`, current.positions);
        }

        continue;
      }

      // BETWEEN
      if (current.references.length === 2) {
        const refObject1 = instructions.get(current.references[0]);
        const refObject2 = instructions.get(current.references[1]);

        if (
          refObject1.positions.length === 2 &&
          refObject2.positions.length === 2
        ) {
          const x = (refObject1.positions[0] + refObject2.positions[0]) / 2;
          const y = (refObject1.positions[1] + refObject2.positions[1]) / 2;
          current.positions.push(x, y);
          console.log(`Updated coordinates for ${key}:`, current.positions);
        }

        continue;
      }
    }
  }

  return `${shovelCoordinates}`;
}

function findReferences(instructions, key, isPart2 = false) {
  const result = new Set();

  const unprocessed = [key];

  while (unprocessed.length > 0) {
    const term = unprocessed.pop();

    result.add(term);
    const instruction = instructions.get(term);


// TODO is Part 2 is tricky .. some terms are not defined - only referenced 
// some definitions are also twice defined 
// some undefined terms maybe in 'in between' 
// lots of issues with part 2 


    if (!instruction) {
      console.log(`Instruction for ${term} has problems.`);
    }

    for (const ref of instruction.references) {
      if (!result.has(ref)) {
        unprocessed.push(ref);
      }
    }
  }

  return Array.from(result);
}

function prepareInstructions(config) {
  const instructions = new Map();
  const AT = "at";
  const FROM = "from";
  const IS = "is";
  const BETWEEN = "between";
  const AND = "and";
  const COMMA = ",";

  for (const line of config.raw) {
    const [key, value] = line.split(IS).map((x) => x.trim());
    const instructionObject = {
      positions: [],
      raw: line,
      references: [],
      offsets: [],
    };

    if (value.includes(AT)) {
      instructionObject.positions.push(
        ...value
          .replace(AT, "")
          .split(COMMA)
          .map((x) => Number(x.trim())),
      );

      instructions.set(key, instructionObject);
      continue;
    }
    if (value.includes(FROM)) {
      const [offsets, ref] = value.split(FROM);
      instructionObject.references.push(ref.trim());
      instructionObject.offsets.push(
        ...offsets.split(COMMA).map((x) => Number(x)),
      );

      instructions.set(key, instructionObject);
      continue;
    }

    if (value.includes(BETWEEN)) {
      instructionObject.references.push(
        ...value
          .replace(BETWEEN, "")
          .split(AND)
          .map((x) => x.trim()),
      );

      instructions.set(key, instructionObject);
      continue;
    }

    console.log("Not processed " + line);
  }

  return instructions;
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let inputFile = `${dataDir}\\d7_input.txt`;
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

  config.instructions = prepareInstructions(config);

  //   part1({ ...config });
  part2({ ...config });
}

main();
