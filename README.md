# Blog API – INF222 TAF1

API REST pour la gestion d'un blog simple, développée avec **Node.js + Express + SQLite**.

---

## Prérequis

- [Node.js](https://nodejs.org/) v16 ou supérieur
- npm (inclus avec Node.js)

---

## Installation

```bash
# 1. Cloner le dépôt
git clone <url-du-repo>
cd blog-api

# 2. Installer les dépendances
npm install
```

---

## Démarrage

```bash
# Mode production
npm start

# Mode développement (rechargement automatique)
npm run dev
```

L'API est accessible sur : `http://localhost:3000`  
La documentation Swagger est sur : `http://localhost:3000/api-docs`

---

## Structure du projet

```
blog-api/
├── app.js                          # Point d'entrée
├── blog.db                         # Base SQLite (générée automatiquement)
├── package.json
├── README.md
└── src/
    ├── config/
    │   └── database.js             # Connexion et initialisation SQLite
    ├── controllers/
    │   └── articleController.js    # Logique métier (traitement des requêtes)
    ├── models/
    │   └── article.js              # Requêtes SQL (CRUD)
    ├── routes/
    │   └── articleRoutes.js        # Définition des endpoints + annotations Swagger
    └── swagger/
        └── swagger.js              # Configuration Swagger UI
```

---

## Endpoints

| Méthode  | Endpoint                             | Description                             |
|----------|--------------------------------------|-----------------------------------------|
| `POST`   | `/api/articles`                      | Créer un article                        |
| `GET`    | `/api/articles`                      | Lister tous les articles                |
| `GET`    | `/api/articles?categorie=Tech`       | Filtrer par catégorie                   |
| `GET`    | `/api/articles?auteur=MASSODA`       | Filtrer par auteur                      |
| `GET`    | `/api/articles?date=2026-03-18`      | Filtrer par date                        |
| `GET`    | `/api/articles/search?query=texte`   | Rechercher par titre ou contenu         |
| `GET`    | `/api/articles/:id`                  | Récupérer un article par ID             |
| `PUT`    | `/api/articles/:id`                  | Modifier un article                     |
| `DELETE` | `/api/articles/:id`                  | Supprimer un article                    |

---

## Codes HTTP utilisés

| Code  | Signification                                      |
|-------|----------------------------------------------------|
| `200` | Succès (lecture, mise à jour, suppression)         |
| `201` | Création réussie                                   |
| `400` | Requête invalide (données manquantes ou incorrectes) |
| `404` | Article non trouvé                                 |
| `500` | Erreur interne du serveur                          |

---

## Exemples d'utilisation

### Créer un article

```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "Introduction à Node.js",
    "contenu": "Node.js est un environnement d exécution JavaScript côté serveur...",
    "auteur": "MASSODA",
    "categorie": "Tech",
    "tags": ["nodejs", "javascript", "backend"]
  }'
```

**Réponse (201) :**
```json
{
  "message": "Article créé avec succès.",
  "article": {
    "id": 1,
    "titre": "Introduction à Node.js",
    "contenu": "Node.js est un environnement...",
    "auteur": "MASSODA",
    "date": "2026-03-18",
    "categorie": "Tech",
    "tags": ["nodejs", "javascript", "backend"],
    "created_at": "2026-03-18 12:00:00"
  }
}
```

---

### Lister tous les articles

```bash
curl http://localhost:3000/api/articles
```

### Filtrer par catégorie et date

```bash
curl "http://localhost:3000/api/articles?categorie=Tech&date=2026-03-18"
```

### Rechercher un article

```bash
curl "http://localhost:3000/api/articles/search?query=nodejs"
```

### Récupérer un article par ID

```bash
curl http://localhost:3000/api/articles/1
```

### Modifier un article

```bash
curl -X PUT http://localhost:3000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "Introduction à Node.js (v2)",
    "tags": ["nodejs", "express", "api"]
  }'
```

### Supprimer un article

```bash
curl -X DELETE http://localhost:3000/api/articles/1
```

---

## Structure d'un article

| Champ       | Type     | Obligatoire | Description                    |
|-------------|----------|-------------|--------------------------------|
| `titre`     | string   | ✅ Oui      | Titre de l'article             |
| `contenu`   | string   | ✅ Oui      | Corps de l'article             |
| `auteur`    | string   | ✅ Oui      | Nom de l'auteur                |
| `date`      | string   | ❌ Non      | Date (YYYY-MM-DD), auto si absent |
| `categorie` | string   | ❌ Non      | Catégorie (ex: Tech, Culture)  |
| `tags`      | string[] | ❌ Non      | Tableau de tags                |

---

## Technologies utilisées

- **Node.js** – Environnement d'exécution
- **Express.js** – Framework web
- **better-sqlite3** – Base de données SQLite (synchrone, sans serveur)
- **swagger-jsdoc** – Génération de la spec OpenAPI depuis les commentaires JSDoc
- **swagger-ui-express** – Interface visuelle de la documentation
- **cors** – Gestion des CORS (Cross-Origin Resource Sharing)

---

## Auteur

MASSODA – INF222 EC1, Université de Yaoundé I
