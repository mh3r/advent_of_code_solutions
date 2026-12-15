import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

function part1(config) {
  let answer = 0;
  const correctAnswer = [6, 1676];

  answer = findMiddleEarth(config);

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

function findMiddleEarth(config) {
  const middleElements = config.middleElements;
  const middleIndex = config.middleIndex;
  const connections = config.connections;

  let retval = null;

  let currentMid = middleElements[1];
  let others = middleElements.filter((x) => x !== currentMid);

  const traversed = [...middleElements];
  for (let i = 1; i <= middleIndex; i++) {
    currentMid = connections
      .get(currentMid)
      ?.find((x) => !traversed.includes(x));

    const nextMidLegs = connections.get(currentMid);

    const tmpOthers = [];
    for (const other of others) {
      const otherLegs = connections.get(other);
      const nextotherLeg = otherLegs.find(
        (x) => nextMidLegs.includes(x) && !traversed.includes(x),
      );
      tmpOthers.push(nextotherLeg);
    }
    others = tmpOthers;
    traversed.push(currentMid, ...others);

    if (i === middleIndex) {
      retval = currentMid;
      break;
    }
  }
  return retval;
}

function prepareconfig(config) {
  const connections = new Map();
  for (const line of config.raw) {
    console.log(line);
    const [a, b] = line.split("-");
    connections.set(
      a,
      b.split(",").map((x) => x.trim()),
    );
  }

  completeConnectionTree(connections);
  config.connections = connections;

  determineMiddleElement(config);
}

function determineMiddleElement(config) {
  const connections = config.connections;

  const corners = [...connections.keys()].filter(
    (key) => connections.get(key).length === 2,
  );

  const sides = [...connections.keys()].filter(
    (key) => connections.get(key).length === 3,
  );

  const middleIndex = (sides.length / 4 + 1) / 2;

  console.log("Corners: ", corners);
  
  console.log("Middle Index: ", middleIndex);

  config.middleIndex = middleIndex;

  const middleElements = deriveMiddleSide(
    corners,
    sides,
    connections,
    middleIndex,
  );
  config.middleElements = middleElements;
  console.log("Middle Elements: ", middleElements);
}

function deriveMiddleSide(corners, sides, connections, middleIndex) {
  const pickACorner = corners[0];

  const perimeterVertices = [...corners, ...sides];

  const topEdge = [];
  topEdge.push(pickACorner);

  while (topEdge.length <= middleIndex + 2) {
    const legs = connections.get(topEdge[topEdge.length - 1]);

    const chooseALeg = legs.find(
      (leg) => !topEdge.includes(leg) && perimeterVertices.includes(leg),
    );

    if (chooseALeg !== undefined) {
      topEdge.push(chooseALeg);
    } else {
      console.log("No valid leg found, breaking out of loop.");
      break;
    }
  }

  return [
    topEdge[middleIndex - 1],
    topEdge[middleIndex],
    topEdge[middleIndex + 1],
  ];
}

function findVerticesOfElement(connections, element) {
  const vertices = [];

  for (const [key, values] of connections.entries()) {
    if (values.includes(element)) {
      vertices.push(key);
    }
  }

  return vertices;
}

function completeConnectionTree(connections) {
  const vertices = new Set();

  for (const [a, bs] of connections.entries()) {
    vertices.add(a);
    for (const b of bs) {
      vertices.add(b);
    }
  }

  for (const vertex of vertices) {
    const value = connections.has(vertex) ? connections.get(vertex) : [];
    value.push(...findVerticesOfElement(connections, vertex));
    connections.set(vertex, [...new Set(value)]);
  }
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let inputFile = `${dataDir}\\d6_input.txt`;
  // inputFile = `${baseDir}\\data\\test.txt`;

  // console.log("Input File: " + inputFile);
  const lines = tools
    .readFileFromLocal(inputFile)
    .split(/\r?\n/)
    .filter((x) => x);
  if (lines[lines.length - 1].length == 0) lines.pop();

  const config = {
    raw: lines,
  };

  prepareconfig(config);

  // part1({ ...config });
  part2({ ...config });
}

main();
