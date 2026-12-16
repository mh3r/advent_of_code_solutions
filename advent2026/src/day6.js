import * as tools from "../../js-util/tools.js";

const YEAR = 2026;

function part1(config) {
  let answer = 0;
  const correctAnswer = ['6', '1676'];

  determineMiddleElement(config);

  answer = findMiddleEarth(config);

  console.log(`Part 1: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function part2(config) {
  let answer = null;
  const correctAnswer = ['12,22', '38,52'];
  const isTest = config.isTest;

  const target = isTest ? ['1', '2', '7'] : ['1', '2', '2026'];

  const targetCoordinates = indenfityTargetCoordinates(
    config.connections,
    target,
    config.corners,
    config.sides,
  );

  const sideLength = config.sides.length / 4 + 2;

  answer = part2Answer(targetCoordinates, sideLength, isTest);

  console.log(`Part 2: ${answer}`);
  console.assert(
    correctAnswer.includes(answer),
    `${answer} should have been ${correctAnswer}`,
  );
}

function indenfityTargetCoordinates(connections, target, corners, sides) {
  const coordinateMap = new Map();

  const traversed = [];
  const allMap = [];
  const firstRow = mapFirstRow(connections, corners, sides);
  const sideLength = firstRow.length;

  allMap.push(firstRow);
  traversed.push(...firstRow);

  for (const element of firstRow) {
    if (target.includes(element)) {
      coordinateMap.set(element, [0, firstRow.indexOf(element)]);
    }
  }

  outerloop: for (let y = 1; y < sideLength; y++) {
    const tmpRow = [];

    for (let x = 0; x < sideLength; x++) {
      const previousCursor = allMap[y - 1][x];
      const currentCursor = connections
        .get(previousCursor)
        .find((x) => !traversed.includes(x));

      tmpRow.push(currentCursor);
      traversed.push(currentCursor);

      if (target.includes(currentCursor)) {
        coordinateMap.set(currentCursor, [y, x]);
      }
      if (target.length <= coordinateMap.size) {
        break outerloop;
      }
    }
    allMap.push(tmpRow);
  }

  return coordinateMap;
}

function part2Answer(targetCoordinates, sideLength, isTest) {
  const ONE = '1';
  const TWO = '2';
  const SEVEN = '7';
  const TWO_THOUSAND_TWENTY_SIX = '2026';

  const targetLight = isTest ? SEVEN : TWO_THOUSAND_TWENTY_SIX;

  const reOrientedCoordinates = new Map();
  reOrientedCoordinates.set(ONE, []);
  reOrientedCoordinates.set(TWO, []);
  reOrientedCoordinates.set(targetLight, []);

  const cartesianCoordinates = new Map();
  const offset = sideLength - 1;

  if (isTest) {
    cartesianCoordinates.set(ONE, [11, 20]);
    cartesianCoordinates.set(TWO, [10, 22]);
  } else {
    cartesianCoordinates.set(ONE, [47, 30]);
    cartesianCoordinates.set(TWO, [29, 59]);
  }

  const oneXOriginal = targetCoordinates.get(ONE)[0];
  const oneYOriginal = targetCoordinates.get(ONE)[1];

  const oneXCartesian = cartesianCoordinates.get(ONE)[0];
  const oneYCartesian = cartesianCoordinates.get(ONE)[1];

  const twoXOriginal = targetCoordinates.get(TWO)[0];
  const twoYOriginal = targetCoordinates.get(TWO)[1];

  const twoXCartesian = cartesianCoordinates.get(TWO)[0];
  const twoYCartesian = cartesianCoordinates.get(TWO)[1];

  const targetXOriginal = targetCoordinates.get(targetLight)[0];
  const targetYOriginal = targetCoordinates.get(targetLight)[1];

  const isOneLeftToTwoOriginal = oneXOriginal < twoXOriginal;
  const isOneLeftToTwoCartesian = oneXCartesian < twoXCartesian;

  if (isOneLeftToTwoOriginal === isOneLeftToTwoCartesian) {
    reOrientedCoordinates.get(ONE).push(oneXOriginal);
    reOrientedCoordinates.get(TWO).push(twoXOriginal);
    reOrientedCoordinates.get(targetLight).push(targetXOriginal);
  } else {
    reOrientedCoordinates.get(ONE).push(offset - oneXOriginal);
    reOrientedCoordinates.get(TWO).push(offset - twoXOriginal);
    reOrientedCoordinates.get(targetLight).push(offset - targetXOriginal);
  }

  const isOneHigherToTwoOriginal = oneYOriginal < twoYOriginal;
  const isOneHigherToTwoCartesian = oneYCartesian < twoYCartesian;

  if (isOneHigherToTwoOriginal === isOneHigherToTwoCartesian) {
    reOrientedCoordinates.get(ONE).push(oneYOriginal);
    reOrientedCoordinates.get(TWO).push(twoYOriginal);
    reOrientedCoordinates.get(targetLight).push(targetYOriginal);
  } else {
    reOrientedCoordinates.get(ONE).push(offset - oneYOriginal);
    reOrientedCoordinates.get(TWO).push(offset - twoYOriginal);
    reOrientedCoordinates.get(targetLight).push(offset - targetYOriginal);
  }

  const xCartesianOffset = oneXCartesian - reOrientedCoordinates.get(ONE)[0];
  const yCartesianOffset = oneYCartesian - reOrientedCoordinates.get(ONE)[1];

  const target = reOrientedCoordinates.get(targetLight);
  return `${target[0] + xCartesianOffset},${target[1] + yCartesianOffset}`;
}

function mapFirstRow(connections, corners, sides) {
  const sideLength = sides.length / 4 + 2;

  const firstRow = [];
  const pickACorner = corners[0];
  const perimeters = [...corners, ...sides];

  firstRow.push(pickACorner);

  while (firstRow.length < sideLength) {
    const legs = connections.get(firstRow[firstRow.length - 1]);
    const chooseALeg = legs.find(
      (leg) => !firstRow.includes(leg) && perimeters.includes(leg),
    );

    firstRow.push(chooseALeg);
  }

  return firstRow;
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

function determineMiddleElement(config) {
  const connections = config.connections;
  const corners = config.corners;
  const sides = config.sides;

  const middleIndex = (sides.length / 4 + 1) / 2;
  config.middleIndex = middleIndex;

  const middleElements = deriveMiddleSide(
    corners,
    sides,
    connections,
    middleIndex,
  );
  config.middleElements = middleElements;

  console.log("Corners: ", corners);
  console.log("Middle Index: ", middleIndex);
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

function completeConnectionTree(config) {
  const connections = new Map();
  for (const line of config.raw) {
    const [a, b] = line.split("-");
    connections.set(
      a,
      b.split(",").map((x) => x.trim()),
    );
  }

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

  config.connections = connections;

  const corners = [...connections.keys()].filter(
    (key) => connections.get(key).length === 2,
  );

  const sides = [...connections.keys()].filter(
    (key) => connections.get(key).length === 3,
  );

  config.corners = corners;
  config.sides = sides;
}

function main() {
  const baseDir = `${process.cwd()}\\advent${YEAR}`;
  const dataDir = `${baseDir}\\data`;

  let isTest = false;
  // isTest = true;

  let inputFile = isTest ? `${dataDir}\\test.txt` : `${dataDir}\\d6_input.txt`;

  // console.log("Input File: " + inputFile);
  const lines = tools
    .readFileFromLocal(inputFile)
    .split(/\r?\n/)
    .filter((x) => x);
  if (lines[lines.length - 1].length == 0) lines.pop();

  const config = {
    raw: lines,
    isTest: isTest,
  };

  completeConnectionTree(config);

  part1({ ...config });
  part2({ ...config });
}

main();
