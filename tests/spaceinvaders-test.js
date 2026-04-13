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