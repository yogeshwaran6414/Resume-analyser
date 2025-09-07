const sqlite3 = require('sqlite3').verbose();
const dbPath = process.env.SQLITE_DB || 'resume_analyzer.db';

// Automatically create file if not exists
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) throw err;
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS resumes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    phone TEXT,
    linkedin TEXT,
    portfolio TEXT,
    summary TEXT,
    work_experience TEXT,
    education TEXT,
    projects TEXT,
    certifications TEXT,
    technical_skills TEXT,
    soft_skills TEXT,
    ai_rating INTEGER,
    ai_feedback TEXT,
    ai_upskill_suggestions TEXT,
    original_file TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`);
});

module.exports = db;
