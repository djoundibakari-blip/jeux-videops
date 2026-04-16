# 🎮 Jeux VideoPS

Collection de jeux vidéo rétro avec automatisation CI/CD complète utilisant GitHub Actions et GitHub Pages.

## 📋 Description du projet

Ce projet démontre une automatisation DevOps complète pour une entreprise de jeux vidéo, incluant :

- **Tests automatisés** : Tests unitaires et fonctionnels
- **Qualité de code** : Linting avec les règles de style Google
- **Sécurité** : Audit de sécurité automatique
- **Déploiement continu** : Mise en ligne automatique sur GitHub Pages
- **Conteneurisation** : Support Docker pour l'application web

## 🚀 Fonctionnalités

### Jeux disponibles
- **Space Invaders** : Le classique jeu de tir spatial
- **Space Word** : Jeu de mots dans l'espace

### Automatisation CI/CD
- ✅ Déclenchement automatique sur push et pull request
- ✅ Déclenchement manuel depuis l'interface GitHub
- ✅ Exécution de 8 tests automatisés (5 unitaires + 3 fonctionnels)
- ✅ Linting avec les règles de style Google pour JavaScript
- ✅ Audit de sécurité avec npm audit
- ✅ Rapports détaillés dans l'interface GitHub
- ✅ Déploiement automatique sur GitHub Pages

## 🛠️ Structure du projet

```
├── .github/workflows/
│   └── ci-cd.yml              # Workflow GitHub Actions
├── games/
│   ├── spaceinvaders/         # Jeu Space Invaders
│   └── spaceword/             # Jeu Space Word
├── tests/
│   ├── spaceinvaders-test.js  # Tests existants Space Invaders
│   ├── spaceword-test.js      # Tests existants Space Word
│   ├── additional-unit-tests.js    # 5 tests unitaires supplémentaires
│   └── functional-tests.js    # 3 tests fonctionnels supplémentaires
├── index.html                 # Page d'accueil de la collection
├── Dockerfile                 # Configuration Docker
├── package.json               # Dépendances et scripts npm
├── .eslintrc.js              # Configuration ESLint (style Google)
└── README.md                 # Ce fichier
```

## 🧪 Tests

### Tests unitaires (5 supplémentaires)
1. **calculateScore** : Test de calcul de score avec multiplicateur
2. **isValidPosition** : Test de validation de coordonnées
3. **formatTime** : Test de formatage de temps
4. **calculateDistance** : Test de calcul de distance euclidienne
5. **getRandomColor** : Test de génération de couleur aléatoire

### Tests fonctionnels (3 supplémentaires)
1. **simulateGameplay** : Simulation d'une partie complète
2. **saveGame/loadGame** : Test de sauvegarde/chargement
3. **Leaderboard** : Test du système de classement

## 🔧 Configuration requise

- Node.js 14+
- npm ou yarn
- Compte GitHub avec GitHub Pages activé

## 🚀 Lancement local

```bash
# Installer les dépendances
npm install

# Lancer les tests
npm test

# Lancer le linting
npm run lint

# Lancer l'audit de sécurité
npm run audit

# Démarrer le serveur de développement
npm start
```

## 🐳 Docker

```bash
# Construire l'image Docker
docker build -t jeux-videops .

# Lancer le conteneur
docker run -p 3000:3000 jeux-videops
```

## 🔄 Workflow CI/CD

Le workflow s'exécute automatiquement dans les cas suivants :

1. **Push** sur les branches `main` ou `develop`
2. **Pull Request** vers la branche `main`
3. **Déclenchement manuel** depuis l'interface GitHub

### Étapes du workflow

1. **Test** :
   - Exécution des tests unitaires et fonctionnels
   - Linting du code avec ESLint (style Google)
   - Audit de sécurité avec npm audit
   - Génération de rapports

2. **Build & Deploy** (uniquement sur la branche main) :
   - Construction des jeux
   - Déploiement sur GitHub Pages
   - Mise à jour automatique du site

## 📊 Statistiques

- **2 jeux** disponibles
- **8 tests** automatisés
- **100%** de couverture CI/CD
- **Linting** avec style Google
- **Déploiement** automatique

## 🌐 Déploiement

Le site est automatiquement déployé sur GitHub Pages lors de chaque push sur la branche principale. L'URL de déploiement est disponible dans les actions GitHub.

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/amazing-feature`)
3. Commit les changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est réalisé dans le cadre d'un exercice pédagogique sur l'automatisation DevOps.

---

**🚀 Propulsé par GitHub Actions • Hébergé sur GitHub Pages • Qualité garantie par les tests automatisés**
