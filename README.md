# GestiMag — Mini projet MERN de gestion de magasin

Application de gestion de magasin construite sur la base MERN fournie pour le TP
(MongoDB, Express, React, Node.js), avec une interface entièrement en français.

## Fonctionnalités

- **Authentification simple** : inscription / connexion (mots de passe hachés avec `bcryptjs`).
  Le premier compte créé devient administrateur.
- **Produits** : ajout, modification, suppression, recherche par nom, filtre par catégorie et
  fournisseur, tri (prix, nom, quantité, plus récents).
- **Photos produits** : images locales dans `client/public/products/`, synchronisées avec la
  description de chaque fiche (crédits et licences dans `client/public/products/CREDITS.md`).
- **Catégories** : CRUD complet, avec le nombre de produits associés.
- **Fournisseurs** : CRUD complet, avec le nombre de produits associés.
- **Tableau de bord léger** sur la page produits : nombre de produits, valeur du stock,
  stock faible et ruptures.
- **Suppressions protégées** : impossible de supprimer une catégorie ou un fournisseur
  encore utilisé par un produit.
- Interface responsive (Bootstrap 5 + react-bootstrap) et notifications d'erreur claires.

> ⚠️ Conformément au choix du sujet, l'authentification est **simple, sans JWT** : l'utilisateur
> connecté est conservé côté client (`localStorage`) et les routes de l'API ne sont pas encore
> protégées côté serveur. C'est le prolongement naturel du TP (ajouter JWT + middleware d'auth).

## Stack

| Couche | Technologies |
| --- | --- |
| Frontend | React 19, Vite, Redux Toolkit, React Router, Bootstrap 5 / react-bootstrap |
| Backend | Node.js, Express 5, Mongoose 9 |
| Base de données | MongoDB Atlas |
| Auth | bcryptjs (hash des mots de passe) |

## Structure

```
.
├── server.js              # Point d'entrée Express
├── connect_db.js          # Connexion MongoDB (via .env)
├── seed.js                # Données de démonstration
├── models/                # User, Product, Category, Supplier
├── routes/                # auth, product, category, supplier
├── middleware/
│   └── errorHandler.js    # Erreurs centralisées
├── utils/
│   └── escapeRegex.js
└── client/
    └── src/
        ├── api.js         # Instance axios
        ├── redux/         # auth, product, category, supplier
        ├── components/    # Navbar, cartes, modales, route protégée
        ├── pages/         # Login, Register, Products, Categories, Suppliers, NotFound
        └── utils/format.js
```

## Installation

### 1. Dépendances

```bash
npm install
npm install --prefix client
```

### 2. Base de données

1. Crée un cluster gratuit sur [MongoDB Atlas](https://cloud.mongodb.com).
2. Récupère la chaîne de connexion (`Connect > Drivers`).
3. Copie `.env.example` en `.env` et renseigne ton URI (avec la base `magasin`) :

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/magasin?retryWrites=true&w=majority
```

### 3. Données de démonstration (optionnel)

```bash
npm run seed
```

Comptes créés :

| Rôle | Email | Mot de passe |
| --- | --- | --- |
| Administrateur | `admin@magasin.ma` | `admin123` |
| Vendeur | `vendeur@magasin.ma` | `vendeur123` |

### 4. Lancer le projet

```bash
npm start
```

- API : http://localhost:5000
- Frontend : http://localhost:5173

## API

| Méthode | Route | Description |
| --- | --- | --- |
| POST | `/auth/register` | Créer un compte |
| POST | `/auth/login` | Se connecter |
| GET | `/product?search=&category=&supplier=&sort=` | Lister / filtrer les produits |
| GET | `/product/:id` | Un produit |
| POST | `/product` | Ajouter un produit |
| PUT | `/product/:id` | Modifier un produit |
| DELETE | `/product/:id` | Supprimer un produit |
| GET/POST | `/category` | Lister / ajouter une catégorie |
| PUT/DELETE | `/category/:id` | Modifier / supprimer une catégorie |
| GET/POST | `/supplier` | Lister / ajouter un fournisseur |
| PUT/DELETE | `/supplier/:id` | Modifier / supprimer un fournisseur |

## Scripts

| Commande | Effet |
| --- | --- |
| `npm start` | Lance le backend (nodemon) et le frontend (Vite) |
| `npm run back` | Backend seul |
| `npm run front` | Frontend seul |
| `npm run seed` | Insère le catalogue et les comptes de démonstration |

## Pistes d'amélioration

- Ajouter JWT + middleware d'authentification et des rôles réellement appliqués côté serveur.
- Module de ventes / caisse avec décrément automatique du stock.
- Upload d'images avec Multer au lieu d'URL.
- Pagination côté serveur et export CSV.
