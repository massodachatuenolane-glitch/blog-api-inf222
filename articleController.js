const Article = require('../models/article');

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/articles  –  Créer un article
// ─────────────────────────────────────────────────────────────────────────────
exports.createArticle = (req, res) => {
  try {
    const { titre, contenu, auteur, date, categorie, tags } = req.body;

    // Validation des champs obligatoires
    if (!titre || titre.trim() === '') {
      return res.status(400).json({ error: 'Le titre est obligatoire.' });
    }
    if (!contenu || contenu.trim() === '') {
      return res.status(400).json({ error: 'Le contenu est obligatoire.' });
    }
    if (!auteur || auteur.trim() === '') {
      return res.status(400).json({ error: "L'auteur est obligatoire." });
    }

    const articleDate = date || new Date().toISOString().split('T')[0];
    const article = Article.create({ titre, contenu, auteur, date: articleDate, categorie, tags });

    return res.status(201).json({
      message: 'Article créé avec succès.',
      article
    });
  } catch (err) {
    console.error('[createArticle]', err);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/articles  –  Lister / filtrer les articles
// ─────────────────────────────────────────────────────────────────────────────
exports.getArticles = (req, res) => {
  try {
    const { categorie, auteur, date } = req.query;
    const articles = Article.findAll({ categorie, auteur, date });
    return res.status(200).json(articles);
  } catch (err) {
    console.error('[getArticles]', err);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/articles/search?query=texte  –  Recherche full-text
// ─────────────────────────────────────────────────────────────────────────────
exports.searchArticles = (req, res) => {
  try {
    const { query } = req.query;

    if (!query || query.trim() === '') {
      return res.status(400).json({ error: 'Le paramètre "query" est requis.' });
    }

    const articles = Article.search(query);
    return res.status(200).json(articles);
  } catch (err) {
    console.error('[searchArticles]', err);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/articles/:id  –  Récupérer un article par ID
// ─────────────────────────────────────────────────────────────────────────────
exports.getArticleById = (req, res) => {
  try {
    const article = Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ error: 'Article non trouvé.' });
    }

    return res.status(200).json(article);
  } catch (err) {
    console.error('[getArticleById]', err);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /api/articles/:id  –  Modifier un article
// ─────────────────────────────────────────────────────────────────────────────
exports.updateArticle = (req, res) => {
  try {
    const existing = Article.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Article non trouvé.' });
    }

    const { titre, contenu, categorie, tags } = req.body;

    if (titre !== undefined && titre.trim() === '') {
      return res.status(400).json({ error: 'Le titre ne peut pas être vide.' });
    }
    if (contenu !== undefined && contenu.trim() === '') {
      return res.status(400).json({ error: 'Le contenu ne peut pas être vide.' });
    }

    const updated = Article.update(req.params.id, { titre, contenu, categorie, tags });
    return res.status(200).json({
      message: 'Article mis à jour avec succès.',
      article: updated
    });
  } catch (err) {
    console.error('[updateArticle]', err);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// DELETE /api/articles/:id  –  Supprimer un article
// ─────────────────────────────────────────────────────────────────────────────
exports.deleteArticle = (req, res) => {
  try {
    const deleted = Article.delete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Article non trouvé.' });
    }

    return res.status(200).json({ message: 'Article supprimé avec succès.' });
  } catch (err) {
    console.error('[deleteArticle]', err);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
};
