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

const test5 = distancee({ angle: 5, radius: 50 },{ angle: 10, radius: 100 })