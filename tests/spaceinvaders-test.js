export function clamp(min, max, v) {
  return v > max ? max : v < min ? min : v;
}


const test1 = clamp(1,10,2);
if (test1 === 2) {
    console.log("test réussi");
}
else {
    console.error("test échoué");
    process.exit(1);
}

const test2 = clamp(1,10,-12);
if (test2 === 1) {
    console.log("test réussi");
}
else {
    console.error("test échoué");
    process.exit(1);
}

export function lerp(start, end, v) {
  return start + (end - start) * v;
}


const test3 = lerp(1,10,2);
if (test3 === 19) {
    console.log("test réussi");
}
else {
    console.error("test échoué");
    process.exit(1);
}


const test4 = lerp(1,10,-12);
if (test4 === -107) {
    console.log("test réussi");
}
else {
    console.error("test échoué");
    process.exist(1);
}

export function distance(a, b): number {
  return Math.sqrt(a.radius ** 2 + b.radius ** 2 - 2 * a.radius * b.radius * Math.cos(a.angle - b.angle));
}

const test5 = distance({ angle: 5, radius: 50 },{ angle: 10, radius: 100 })


const test6 = clamp(5, 5, 5)
if (test6 === 5) {
    console.log("test réussi");
}
else {
    console.error("test échoué");
    process.exist(1);
}


const test7 = lerp(1, 1, 1);
if (test7 === 1) {
    console.log("test réussi");
}
else {
    console.error("test échoué");
    process.exist(1);
}

const test8 = lerp(100, 3, -60);
if (test8 === 5920) {
    console.log("test réussi");
}
else {
    console.error("test échoué");
    process.exist(1);
}

const test9 = clamp(0, 0, 0);

if (test9 === 0) {
    console.log("test réussi");
}
else {
    console.error("test échoué");
    process.exist(1);
}

const test10 = clamp(-5, 100, -13);
if (test10 === -5) {
    console.log("test réussi")
}
else {
    console.error("test échoué");
    process.exist(1);
}