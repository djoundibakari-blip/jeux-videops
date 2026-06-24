'use strict';

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function rectIntersect(x1, y1, w1, h1, x2, y2, w2, h2) {
  if (x2 > w1 + x1 || x1 > w2 + x2 || y2 > h1 + y1 || y1 > h2 + y2) {
    return false;
  }
  return true;
}

function circleIntersect(x1, y1, r1, x2, y2, r2) {
  const squareDistance = (x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2);
  return squareDistance <= ((r1 + r2) * (r1 + r2));
}

function timeToString(time) {
  const diffInHrs = time / 3600000;
  const hh = Math.floor(diffInHrs);
  const diffInMin = (diffInHrs - hh) * 60;
  const mm = Math.floor(diffInMin);
  const diffInSec = (diffInMin - mm) * 60;
  const ss = Math.floor(diffInSec);
  const diffInMs = (diffInSec - ss) * 100;
  const ms = Math.floor(diffInMs);
  const formattedMM = mm.toString().padStart(2, '0');
  const formattedSS = ss.toString().padStart(2, '0');
  const formattedMS = ms.toString().padStart(2, '0');
  return `${formattedMM}:${formattedSS}:${formattedMS}`;
}

// --- Tests from spec ---

const t1 = getRandomInt(-42, 42);
if (t1 < 43) {
  console.log('Test 1 OK: getRandomInt(-42,42) < 43');
} else {
  console.error('Test 1 FAIL: getRandomInt(-42,42) should be < 43, got', t1);
  process.exit(1);
}

const t2 = getRandomInt(42, 42);
if (t2 === 42) {
  console.log('Test 2 OK: getRandomInt(42,42) === 42');
} else {
  console.error('Test 2 FAIL: expected 42, got', t2);
  process.exit(1);
}

const t3 = rectIntersect(1, 1, 2, 1, 4, 1, 1, 2);
if (t3 === false) {
  console.log('Test 3 OK: rectIntersect returns false');
} else {
  console.error('Test 3 FAIL: expected false, got', t3);
  process.exit(1);
}

const t4 = rectIntersect(1, 1, 5, 2, 4, 1, 1, 2);
if (t4 === true) {
  console.log('Test 4 OK: rectIntersect returns true');
} else {
  console.error('Test 4 FAIL: expected true, got', t4);
  process.exit(1);
}

const t5 = circleIntersect(3, 2, 1, 6, 1, 1.5);
if (t5 === false) {
  console.log('Test 5 OK: circleIntersect returns false');
} else {
  console.error('Test 5 FAIL: expected false, got', t5);
  process.exit(1);
}

const t6 = circleIntersect(3, 2, 1, 3, -2, 4);
if (t6 === true) {
  console.log('Test 6 OK: circleIntersect returns true');
} else {
  console.error('Test 6 FAIL: expected true, got', t6);
  process.exit(1);
}

const t7 = timeToString(123456789);
if (t7 === '17:36:78') {
  console.log('Test 7 OK: timeToString(123456789)');
} else {
  console.error('Test 7 FAIL: expected "17:36:78", got', t7);
  process.exit(1);
}

const t8 = timeToString('toto');
if (t8 === 'NaN:NaN:NaN') {
  console.log('Test 8 OK: timeToString("toto")');
} else {
  console.error('Test 8 FAIL: expected "NaN:NaN:NaN", got', t8);
  process.exit(1);
}

// --- Tests unitaires supplémentaires ---

const t9 = getRandomInt(0, 0);
if (t9 === 0) {
  console.log('Test 9 OK: getRandomInt(0,0) === 0');
} else {
  console.error('Test 9 FAIL: expected 0, got', t9);
  process.exit(1);
}

const t10 = rectIntersect(0, 0, 10, 10, 5, 5, 10, 10);
if (t10 === true) {
  console.log('Test 10 OK: overlapping rects intersect');
} else {
  console.error('Test 10 FAIL: expected true, got', t10);
  process.exit(1);
}

const t11 = rectIntersect(0, 0, 1, 1, 10, 10, 1, 1);
if (t11 === false) {
  console.log('Test 11 OK: distant rects do not intersect');
} else {
  console.error('Test 11 FAIL: expected false, got', t11);
  process.exit(1);
}

const t12 = circleIntersect(0, 0, 3, 0, 0, 2);
if (t12 === true) {
  console.log('Test 12 OK: concentric circles intersect');
} else {
  console.error('Test 12 FAIL: expected true, got', t12);
  process.exit(1);
}

const t13 = timeToString(60000);
if (t13 === '01:00:00') {
  console.log('Test 13 OK: timeToString(60000) === "01:00:00"');
} else {
  console.error('Test 13 FAIL: expected "01:00:00", got', t13);
  process.exit(1);
}

console.log('\nTous les tests SpaceWord sont passés avec succès!');
