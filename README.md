# FloraDesk

Application de gestion de l'inventaire d'une pépinière, avec la météo de la ville pour adapter l'arrosage.

Projet en **Vanilla JavaScript** (modules ES), **Tailwind CSS v4** et **json-server** comme API REST locale.

## Fonctionnalités

- **Inventaire** : affichage des plantes en cartes (image, nom, nom scientifique, catégorie, exposition, arrosage, quantité, prix).
- **États du stock** : badge « Stock critique » (≤ 5 unités) et « Épuisé » (0 unité).
- **Recherche** par nom commun ou nom scientifique.
- **Filtre** par catégorie.
- **Tri** par nom, prix ou quantité.
- **Ajout, modification et suppression** d'une plante (CRUD) via une fenêtre modale.
- **Validation du formulaire** en temps réel (expressions régulières), bouton « Enregistrer » désactivé tant que le formulaire est invalide.
- **Indicateurs (KPI)** : nombre d'espèces en stock, unités en stock, valeur du stock.
- **Météo** de la ville choisie (température, vent, pluie) via l'API Meteosource.
- **États d'interface** : chargement (skeleton), inventaire vide, aucun résultat, erreur serveur.
- Interface **responsive** et **accessible** (labels, `aria-*`, navigation au clavier).

## Technologies

| Outil | Rôle |
|---|---|
| HTML / Vanilla JS | Structure et logique (`createElement`, `textContent`, `fetch`, `async/await`) |
| Tailwind CSS v4 (CLI) | Styles |
| json-server 0.17.4 | API REST locale sur `db.json` |
| Meteosource API | Données météo |
| Tabler Icons | Icônes |

## Installation

```bash
npm install
```

Créer le fichier `js/key.js` (ignoré par Git) avec votre clé Meteosource :

```js
export const key = "VOTRE_CLE_API"
```

## Lancement

1. Démarrer l'API (port 3000) :

   ```bash
   npm run api
   ```

2. Compiler le CSS :

   ```bash
   npm run dev
   ```

   (`npm run build` pour une version minifiée.)

3. Ouvrir `index.html` avec un serveur local (Live Server de VS Code, ou) :

   ```bash
   python3 -m http.server 5500
   ```

   puis aller sur `http://localhost:5500`.

> Les modules ES ne fonctionnent pas en ouvrant le fichier directement (`file://`) : un serveur local est nécessaire.

## Structure

```text
FloraDesk/
├── index.html         Page unique
├── db.json            Données (plants)
├── src/input.css      Source Tailwind
├── css/output.css     CSS compilé
└── js/
    ├── main.js        Point d'entrée : sélection du DOM et événements
    ├── api.js         Requêtes fetch (json-server et météo)
    ├── script.js      Filtre, recherche, tri et calcul des KPI
    ├── ui.js          Affichage : cartes, chargement, erreurs, météo, KPI
    ├── validation.js  Vérification des champs du formulaire (regex)
    └── key.js         Clé API (non versionnée)
```

## Données

Chaque plante dans `db.json` :

```json
{
  "id": "plt-002",
  "name": "Menthe Poivrée",
  "scientificName": "Mentha piperita",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 7,
  "price": 35,
  "image": "https://thumb.wikimedia.org/…"
}
```

Catégories : Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale.

## API (json-server)

| Méthode | Route | Action |
|---|---|---|
| GET | `/plants` | Liste des plantes |
| GET | `/plants/:id` | Une plante |
| POST | `/plants` | Ajouter |
| PUT | `/plants/:id` | Modifier |
| DELETE | `/plants/:id` | Supprimer |
