const { getDB } = require('../config/database');

/**
 * Modèle Article – encapsule toutes les requêtes SQL sur la table articles.
 */
const Article = {

  /**
   * Crée un article et retourne l'objet complet créé.
   */
  create(data) {
    const db = getDB();
    const stmt = db.prepare(`
      INSERT INTO articles (titre, contenu, auteur, date, categorie, tags)
      VALUES (@titre, @contenu, @auteur, @date, @categorie, @tags)
    `);
    const result = stmt.run({
      titre: data.titre,
      contenu: data.contenu,
      auteur: data.auteur,
      date: data.date,
      categorie: data.categorie || null,
      tags: Array.isArray(data.tags) ? data.tags.join(',') : (data.tags || '')
    });
    return this.findById(result.lastInsertRowid);
  },

  /**
   * Retourne tous les articles, avec filtres optionnels (categorie, auteur, date).
   */
  findAll(filters = {}) {
    const db = getDB();
    let query = 'SELECT * FROM articles WHERE 1=1';
    const params = [];

    if (filters.categorie) {
      query += ' AND categorie = ?';
      params.push(filters.categorie);
    }
    if (filters.auteur) {
      query += ' AND auteur = ?';
      params.push(filters.auteur);
    }
    if (filters.date) {
      query += ' AND date = ?';
      params.push(filters.date);
    }

    query += ' ORDER BY created_at DESC';
    const rows = db.prepare(query).all(...params);
    return rows.map(this._parse);
  },

  /**
   * Retourne un article via son ID, ou null s'il n'existe pas.
   */
  findById(id) {
    const db = getDB();
    const row = db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
    return row ? this._parse(row) : null;
  },

  /**
   * Recherche full-text dans le titre et le contenu.
   */
  search(query) {
    const db = getDB();
    const like = `%${query}%`;
    const rows = db.prepare(`
      SELECT * FROM articles
      WHERE titre LIKE ? OR contenu LIKE ?
      ORDER BY created_at DESC
    `).all(like, like);
    return rows.map(this._parse);
  },

  /**
   * Met à jour les champs fournis d'un article et retourne l'objet mis à jour.
   */
  update(id, data) {
    const db = getDB();
    const fields = [];
    const values = {};

    if (data.titre !== undefined)    { fields.push('titre = @titre');       values.titre    = data.titre; }
    if (data.contenu !== undefined)  { fields.push('contenu = @contenu');   values.contenu  = data.contenu; }
    if (data.categorie !== undefined){ fields.push('categorie = @categorie');values.categorie= data.categorie; }
    if (data.tags !== undefined) {
      fields.push('tags = @tags');
      values.tags = Array.isArray(data.tags) ? data.tags.join(',') : data.tags;
    }

    if (fields.length === 0) return this.findById(id);

    values.id = id;
    db.prepare(`UPDATE articles SET ${fields.join(', ')} WHERE id = @id`).run(values);
    return this.findById(id);
  },

  /**
   * Supprime un article. Retourne true si supprimé, false sinon.
   */
  delete(id) {
    const db = getDB();
    const result = db.prepare('DELETE FROM articles WHERE id = ?').run(id);
    return result.changes > 0;
  },

  /**
   * Convertit les tags CSV en tableau JS.
   */
  _parse(row) {
    return {
      ...row,
      tags: row.tags ? row.tags.split(',').filter(t => t.trim() !== '') : []
    };
  }
};

module.exports = Article;
