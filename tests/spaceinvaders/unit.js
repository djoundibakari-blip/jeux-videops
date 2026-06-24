'use strict';

function clamp(min, max, v) {
  return v > max ? max : v < min ? min : v;
}

function lerp(start, end, v) {
  return start + (end - start) * v;
}

function distance(a, b) {
  return Math.sqrt(
    a.radius ** 2 + b.radius ** 2 -
    2 * a.radius * b.radius * Math.cos(a.angle - b.angle),
  );
}

function toVector(polarVector) {
  return {
    x: polarVector.radius * Math.cos(polarVector.angle),
    y: polarVector.radius * Math.sin(polarVector.angle),
  };
}

function magnitude(vector) {
  return Math.sqrt(vector.x ** 2 + vector.y ** 2);
}

function normalize(vector) {
  const mag = magnitude(vector);
  return {
    x: mag ? vector.x / mag : 0,
    y: mag ? vector.y / mag : 0,
  };
}

function dot(a, b) {
  return a.x * b.x + a.y * b.y;
}

function add(a, b) {
  return {x: a.x + b.x, y: a.y + b.y};
}

function subtract(a, b) {
  return {x: a.x - b.x, y: a.y - b.y};
}

// --- Tests from spec ---

const t1 = clamp(1, 10, 2);
if (t1 === 2) {
  console.log('Test 1 OK: clamp(1,10,2) === 2');
} else {
  console.error('Test 1 FAIL: expected 2, got', t1);
  process.exit(1);
}

const t2 = clamp(1, 10, -12);
if (t2 === 1) {
  console.log('Test 2 OK: clamp(1,10,-12) === 1');
} else {
  console.error('Test 2 FAIL: expected 1, got', t2);
  process.exit(1);
}

const t3 = lerp(1, 10, 2);
if (t3 === 19) {
  console.log('Test 3 OK: lerp(1,10,2) === 19');
} else {
  console.error('Test 3 FAIL: expected 19, got', t3);
  process.exit(1);
}

const t4 = lerp(1, 10, -12);
if (t4 === -107) {
  console.log('Test 4 OK: lerp(1,10,-12) === -107');
} else {
  console.error('Test 4 FAIL: expected -107, got', t4);
  process.exit(1);
}

const t5 = distance({angle: 5, radius: 50}, {angle: 10, radius: 100});
if (Math.abs(t5 - 98.30248290540649) < 1e-10) {
  console.log('Test 5 OK: distance === 98.302...');
} else {
  console.error('Test 5 FAIL: expected 98.302..., got', t5);
  process.exit(1);
}

const t6 = toVector({angle: 5, radius: 50});
if (
  Math.abs(t6.x - 14.183109273161312) < 1e-10 &&
  Math.abs(t6.y - (-47.946213733156924)) < 1e-10
) {
  console.log('Test 6 OK: toVector');
} else {
  console.error('Test 6 FAIL: got', t6);
  process.exit(1);
}

const t7 = distance({angle: 5, radius: 50}, {angle: -10, radius: 100});
if (Math.abs(t7 - 141.76346189546945) < 1e-10) {
  console.log('Test 7 OK: distance === 141.763...');
} else {
  console.error('Test 7 FAIL: expected 141.763..., got', t7);
  process.exit(1);
}

const t8 = normalize({x: 5, y: 50});
if (
  Math.abs(t8.x - 0.09950371902099892) < 1e-10 &&
  Math.abs(t8.y - 0.9950371902099892) < 1e-10
) {
  console.log('Test 8 OK: normalize');
} else {
  console.error('Test 8 FAIL: got', t8);
  process.exit(1);
}

const t9 = dot({x: 5, y: 50}, {x: 10, y: 100});
if (t9 === 5050) {
  console.log('Test 9 OK: dot === 5050');
} else {
  console.error('Test 9 FAIL: expected 5050, got', t9);
  process.exit(1);
}

const t10 = add({x: 5, y: 50}, {x: 10, y: 100});
if (t10.x === 15 && t10.y === 150) {
  console.log('Test 10 OK: add');
} else {
  console.error('Test 10 FAIL: got', t10);
  process.exit(1);
}

const t11 = subtract({x: 5, y: 50}, {x: 10, y: 100});
if (t11.x === -5 && t11.y === -50) {
  console.log('Test 11 OK: subtract');
} else {
  console.error('Test 11 FAIL: got', t11);
  process.exit(1);
}

// --- Tests unitaires supplémentaires ---

const t12 = clamp(0, 10, 15);
if (t12 === 10) {
  console.log('Test 12 OK: clamp above max returns max');
} else {
  console.error('Test 12 FAIL: expected 10, got', t12);
  process.exit(1);
}

const t13 = lerp(0, 100, 0.5);
if (t13 === 50) {
  console.log('Test 13 OK: lerp midpoint');
} else {
  console.error('Test 13 FAIL: expected 50, got', t13);
  process.exit(1);
}

const t14 = dot({x: 1, y: 0}, {x: 0, y: 1});
if (t14 === 0) {
  console.log('Test 14 OK: perpendicular vectors dot === 0');
} else {
  console.error('Test 14 FAIL: expected 0, got', t14);
  process.exit(1);
}

const t15 = subtract({x: 10, y: 10}, {x: 10, y: 10});
if (t15.x === 0 && t15.y === 0) {
  console.log('Test 15 OK: subtract same vector gives zero');
} else {
  console.error('Test 15 FAIL: got', t15);
  process.exit(1);
}

const t16 = normalize({x: 1, y: 0});
if (t16.x === 1 && t16.y === 0) {
  console.log('Test 16 OK: normalize unit vector');
} else {
  console.error('Test 16 FAIL: got', t16);
  process.exit(1);
}

console.log('\nTous les tests SpaceInvaders sont passés avec succès!');
