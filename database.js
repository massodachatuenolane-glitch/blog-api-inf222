const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '../../blog.db');

let db;

/**
 * Retourne l'instance unique de la base de données (singleton).
 */
function getDB() {
  if (!db) {
    db = new Database(DB_PATH);
    // Activer les foreign keys
    db.pragma('journal_mode = WAL');
  }
  return db;
}

/**
 * Crée les tables si elles n'existent pas encore.
 */
function initDB() {
  const database = getDB();
  database.exec(`
    CREATE TABLE IF NOT EXISTS articles (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      titre      TEXT    NOT NULL,
      contenu    TEXT    NOT NULL,
      auteur     TEXT    NOT NULL,
      date       TEXT    NOT NULL,
      categorie  TEXT,
      tags       TEXT,
      created_at TEXT    DEFAULT (datetime('now'))
    )
  `);
  console.log('📦 Base de données SQLite initialisée : blog.db');
}

module.exports = { getDB, initDB };
