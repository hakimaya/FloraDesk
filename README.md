🌱 FloraDesk — Gestion de pépinière
FloraDesk est une application web de gestion de pépinière développée dans le cadre du troisième sprint de la formation YouCode. Elle permet de gérer le stock de plantes, de consulter les indicateurs de l'inventaire et d'obtenir des conseils d'entretien selon la météo d'une ville.
Fonctionnalités
- Chargement initial des plantes depuis un fichier JSON local avec Fetch API.
- Ajout, modification et suppression de plantes avec confirmation de suppression (CRUD).
- Validation des formulaires avec des expressions régulières (Regex).
- Affichage automatique du badge « Stock critique » lorsque la quantité est inférieure ou égale à 5.
- Tableau de bord dynamique : nombre de références en stock, quantité totale et valeur totale du stock en DH.
- Recherche par nom commun ou scientifique, filtrage par catégorie et tri par nom, prix ou quantité.
- Consultation de la météo par ville avec Open-Meteo : température, vent, précipitations et conseils d'entretien.
- Gestion des états de chargement, des erreurs et des résultats vides.
- Interface responsive et navigation au clavier.
Technologies utilisées
- HTML5 : structure de l'interface.
- CSS3 : mise en page responsive avec Flexbox, Grid et Media Queries.
- JavaScript Vanilla (ES6+) : DOM, événements, CRUD, filter(), reduce(), sort(), async/await et Fetch API.
- JSON : données initiales des plantes.
- Open-Meteo API : géolocalisation des villes et données météorologiques.
- Git, GitHub et Jira : versionnement et suivi du projet.
Structure principale du projet
FloraDesk/
├── index.html
├── css/
│   └── style.css
├── data/
│   └── plants.json
├── js/
│   ├── main.js
│   ├── data.js
│   ├── ui.js
│   ├── validation.js
│   ├── weather.js
│   └── filter.js
└── README.md
Installation et lancement
1. Cloner le dépôt :
   git clone https://github.com/hakimaya/FloraDesk.git
   cd FloraDesk
2. Ouvrir le dossier dans Visual Studio Code.
3. Lancer index.html avec l'extension Live Server.
Il est également possible de démarrer un serveur local avec Python 3 :
python -m http.server 8000
Puis ouvrir http://localhost:8000 dans le navigateur.

Une connexion Internet est nécessaire pour récupérer les données météo. Aucune clé API n'est requise pour l'utilisation d'Open-Meteo dans ce projet.
Captures d'écran
<!-- Ajouter les captures réelles dans le dossier screenshots/ avant la livraison. -->- Tableau de bord et widget météo.
- Inventaire des plantes et filtres.
- Formulaire d'ajout ou de modification.
- Version mobile.
<!-- Exemple d'intégration : ![Tableau de bord](screenshots/dashboard.png) -->Ressources
- Open-Meteo — Forecast API
- Open-Meteo — Geocoding API
- Tableau Jira
Auteur
Aya Hakim — Apprenante à YouCode Safi, promotion 2026–2027.
