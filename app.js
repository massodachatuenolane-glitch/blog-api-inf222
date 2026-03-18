const express = require('express');
const cors = require('cors');
const articleRoutes = require('./src/routes/articleRoutes');
const { setupSwagger } = require('./src/swagger/swagger');
const { initDB } = require('./src/config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ──────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Initialisation de la base de données ────────────────────────────────────
initDB();

// ── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/articles', articleRoutes);

// ── Swagger ──────────────────────────────────────────────────────────────────
setupSwagger(app);

// ── Route racine ─────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenue sur Blog API – INF222 TAF1',
    documentation: '/api-docs',
    endpoints: {
      articles: '/api/articles',
      search: '/api/articles/search?query=texte'
    }
  });
});

// ── 404 ───────────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée.' });
});

// ── Gestionnaire d'erreurs global ─────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erreur interne du serveur.' });
});

// ── Démarrage ─────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅ Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📚 Documentation Swagger : http://localhost:${PORT}/api-docs\n`);
});

module.exports = app;
