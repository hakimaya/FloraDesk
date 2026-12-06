# 🌿 FloraDesk

FloraDesk est une application web de gestion de pépinière permettant de gérer l'inventaire des plantes, de suivre les stocks et de consulter la météo pour adapter les conseils d'entretien.

## Objectifs du projet

- Digitaliser la gestion des stocks.
- Réduire les erreurs de comptage.
- Identifier les stocks critiques.
- Adapter l'entretien des plantes aux conditions météorologiques.

## Fonctionnalités

- Tableau de bord avec des KPIs dynamiques.
- Ajout, modification et suppression des plantes (CRUD).
- Validation des formulaires avec Regex.
- Alerte de stock critique (quantité ≤ 5).
- Recherche dynamique par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom, prix et quantité.
- Consultation de la météo par ville avec Open-Meteo.
- Conseils d'entretien selon les conditions météorologiques.
- Gestion des états de chargement, d'erreur et de résultats vides.
- Interface responsive et accessible.

## Technologies utilisées

- HTML5
- CSS3 (Flexbox, Grid et Media Queries)
- JavaScript Vanilla (ES6+)
- JSON
- API Open-Meteo
- Git & GitHub
- Jira

## Structure du projet

```
FloraDesk/
├── css/
│   └── style.css
├── data/
│   └── plants.json
├── js/
│   ├── data.js
│   ├── filter.js
│   ├── main.js
│   ├── ui.js
│   ├── validation.js
│   └── weather.js
├── screenshots/
│   ├── dashboard.png
│   ├── inventory.png
│   └── crud.png
├── .gitignore
├── index.html
└── README.md
```

## Installation et lancement

1. Cloner le dépôt :

```bash
git clone https://github.com/hakimaya/FloraDesk.git
```

2. Accéder au dossier :

```bash
cd FloraDesk
```

3. Ouvrir le projet dans Visual Studio Code.
4. Lancer `index.html` avec Live Server.

Aucune installation de dépendances ni clé API n'est nécessaire.

## Captures d'écran

### Tableau de bord

![Tableau de bord](screenshots/dashboard.png)

### Inventaire des plantes

![Inventaire](screenshots/inventory.png)

### Formulaire d'ajout

![Ajout d'une plante](screenshots/crud.png)

## Architecture JavaScript

| Fichier | Responsabilité |
|---|---|
| data.js | Chargement des données JSON |
| main.js | Initialisation de l'application |
| ui.js | Affichage, CRUD et calcul des KPIs |
| filter.js | Recherche, filtrage et tri |
| validation.js | Validation des formulaires |
| weather.js | Consommation des API météo et conseils |

## Gestion des données

Les données initiales sont chargées depuis le fichier `plants.json` avec Fetch et async/await.

Les modifications de l'inventaire sont gérées en mémoire et sont réinitialisées après le rechargement de la page.

## Gestion du projet

La planification et le suivi des tâches sont réalisés avec Jira.

Le versioning est assuré avec Git et GitHub en utilisant des commits conventionnels.

- [Dépôt GitHub](https://github.com/hakimaya/FloraDesk)
- [Tableau Jira](https://hakimaya630.atlassian.net/jira/software/projects/FLOR/boards/35)

## Auteur

**Aya Hakim**

YouCode Safi — Promotion 2026/2027

Projet individuel — Sprint 3

Du 30 novembre au 4 décembre 2026.
