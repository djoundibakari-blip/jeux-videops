'use strict';

// Test fonctionnel 1: Initialisation de l'état du jeu
function createGameState() {
  return {
    score: 0,
    lives: 3,
    level: 1,
    enemies: [],
    playerX: 400,
    playerY: 550,
    bullets: [],
    gameOver: false,
  };
}

const state = createGameState();
if (
  state.score === 0 && state.lives === 3 && state.level === 1 &&
  state.gameOver === false && state.playerX === 400
) {
  console.log('Test fonctionnel 1 OK: initialisation état du jeu');
} else {
  console.error('Test fonctionnel 1 FAIL:', state);
  process.exit(1);
}

// Test fonctionnel 2: Vague d'ennemis
function spawnEnemies(rows, cols) {
  const enemies = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      enemies.push({x: c * 60, y: r * 50, alive: true});
    }
  }
  return enemies;
}

const enemies = spawnEnemies(3, 5);
const lastEnemy = enemies[enemies.length - 1];
if (
  enemies.length === 15 && enemies[0].alive === true &&
  lastEnemy.x === 240 && lastEnemy.y === 100
) {
  console.log('Test fonctionnel 2 OK: spawn vague ennemis');
} else {
  console.error('Test fonctionnel 2 FAIL: length=' + enemies.length, lastEnemy);
  process.exit(1);
}

// Test fonctionnel 3: Collision balle-ennemi
function checkBulletHit(bullet, enemyList) {
  for (let i = 0; i < enemyList.length; i++) {
    const e = enemyList[i];
    if (!e.alive) continue;
    if (Math.abs(bullet.x - e.x) < 20 && Math.abs(bullet.y - e.y) < 20) {
      e.alive = false;
      return true;
    }
  }
  return false;
}

const testEnemies = [
  {x: 100, y: 100, alive: true},
  {x: 200, y: 100, alive: true},
];
const hit1 = checkBulletHit({x: 102, y: 105}, testEnemies);
const hit2 = checkBulletHit({x: 500, y: 500}, testEnemies);

if (hit1 === true && testEnemies[0].alive === false && hit2 === false) {
  console.log('Test fonctionnel 3 OK: collision balle-ennemi');
} else {
  console.error('Test fonctionnel 3 FAIL:', hit1, hit2, testEnemies[0].alive);
  process.exit(1);
}

console.log('\nTous les tests fonctionnels SpaceInvaders sont passés!');
