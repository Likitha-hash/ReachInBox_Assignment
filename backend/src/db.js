import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db;

export async function initDB() {
  const dbPath = path.join(__dirname, '../emails.db');
  db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error('❌ Database connection failed:', err.message);
    else console.log('✅ SQLite3 Database connected.');
  });

  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS emails (
        id TEXT PRIMARY KEY,
        sender TEXT,
        subject TEXT,
        body TEXT,
        category TEXT,
        account TEXT,
        folder TEXT,
        date TEXT
      )
    `);
  });

  return db;
}
