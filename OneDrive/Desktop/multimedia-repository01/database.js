const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'multimedia.db');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Photos table
  db.run(`
    CREATE TABLE IF NOT EXISTS photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      photographer TEXT,
      upload_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      file_path TEXT NOT NULL,
      file_name TEXT NOT NULL
    )
  `);

  // Videos table
  db.run(`
    CREATE TABLE IF NOT EXISTS videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      director TEXT,
      duration TEXT,
      genre TEXT,
      resolution TEXT,
      upload_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      file_path TEXT NOT NULL,
      file_name TEXT NOT NULL
    )
  `);

  // Music table
  db.run(`
    CREATE TABLE IF NOT EXISTS music (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      artist TEXT,
      album TEXT,
      genre TEXT,
      duration TEXT,
      release_year TEXT,
      upload_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      file_path TEXT NOT NULL,
      file_name TEXT NOT NULL
    )
  `);
});

module.exports = db;