const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API – INF222 TAF1',
      version: '1.0.0',
      description: `
API REST pour la gestion d'un blog simple.
Développée dans le cadre du **TAF1 de INF222 (EC1 – Développement Backend)**.

## Fonctionnalités
- CRUD complet sur les articles
- Filtrage par catégorie, auteur ou date
- Recherche full-text dans le titre et le contenu

## Technologies
- **Node.js + Express**
- **SQLite** (via better-sqlite3)
- **Swagger UI** pour la documentation
      `,
      contact: {
        name: 'MASSODA – Université de Yaoundé I'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Serveur local de développement'
      }
    ],
    tags: [
      {
        name: 'Articles',
        description: 'Gestion des articles du blog'
      }
    ]
  },
  apis: ['./src/routes/*.js']
};

const specs = swaggerJsdoc(options);

function setupSwagger(app) {
  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(specs, {
      customSiteTitle: 'Blog API – INF222',
      customCss: `
        .swagger-ui .topbar { display: none }
        .swagger-ui .info h2 { color: #3b4151 }
      `,
      swaggerOptions: {
        persistAuthorization: true,
        displayRequestDuration: true,
        docExpansion: 'list'
      }
    })
  );
}

module.exports = { setupSwagger, specs };
