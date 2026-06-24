'use strict';

// Test fonctionnel 1: Validation de mots du dictionnaire
function isValidWord(word, dictionary) {
  return dictionary.includes(word.toLowerCase());
}

function calculateWordScore(word) {
  const len = word.length;
  if (len <= 3) return 10;
  if (len <= 5) return 25;
  if (len <= 7) return 50;
  return 100;
}

const dictionary = ['space', 'star', 'moon', 'planet', 'orbit', 'galaxy', 'universe'];

const valid1 = isValidWord('SPACE', dictionary);
const valid2 = isValidWord('invalid', dictionary);

if (valid1 === true && valid2 === false) {
  console.log('Test fonctionnel 1 OK: validation de mots');
} else {
  console.error('Test fonctionnel 1 FAIL:', valid1, valid2);
  process.exit(1);
}

// Test fonctionnel 2: Calcul de score selon la longueur du mot
const s1 = calculateWordScore('hi');
const s2 = calculateWordScore('moon');
const s3 = calculateWordScore('galaxy');
const s4 = calculateWordScore('universe');

if (s1 === 10 && s2 === 25 && s3 === 50 && s4 === 100) {
  console.log('Test fonctionnel 2 OK: calcul de score selon longueur');
} else {
  console.error('Test fonctionnel 2 FAIL:', s1, s2, s3, s4);
  process.exit(1);
}

// Test fonctionnel 3: Gestion de session de jeu
function createSession(playerName) {
  return {
    player: playerName,
    score: 0,
    wordsFound: [],
    active: true,
  };
}

function addWord(session, word, dict) {
  if (!session.active) return false;
  if (!isValidWord(word, dict)) return false;
  if (session.wordsFound.includes(word.toLowerCase())) return false;
  session.wordsFound.push(word.toLowerCase());
  session.score += calculateWordScore(word);
  return true;
}

const session = createSession('TestPlayer');
const r1 = addWord(session, 'SPACE', dictionary);
const r2 = addWord(session, 'space', dictionary);
const r3 = addWord(session, 'invalid', dictionary);

if (r1 === true && r2 === false && r3 === false &&
    session.score === 25 && session.wordsFound.length === 1) {
  console.log('Test fonctionnel 3 OK: session de jeu');
} else {
  console.error('Test fonctionnel 3 FAIL:', r1, r2, r3, session);
  process.exit(1);
}

console.log('\nTous les tests fonctionnels SpaceWord sont passés!');
