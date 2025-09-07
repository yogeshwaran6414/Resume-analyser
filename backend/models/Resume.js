const db = require('../config/db');

function saveResume(data) {
  return new Promise((resolve, reject) => {
    const {
      name, email, phone, linkedin, portfolio, summary,
      work_experience, education, projects, certifications,
      technical_skills, soft_skills, ai_rating, ai_feedback,
      ai_upskill_suggestions, original_file
    } = data;

    const stmt = db.prepare(`INSERT INTO resumes 
      (name, email, phone, linkedin, portfolio, summary, work_experience, education, projects, certifications, technical_skills, soft_skills, ai_rating, ai_feedback, ai_upskill_suggestions, original_file)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    stmt.run(
      name, email, phone, linkedin, portfolio, summary,
      JSON.stringify(work_experience), JSON.stringify(education),
      JSON.stringify(projects), JSON.stringify(certifications),
      JSON.stringify(technical_skills), JSON.stringify(soft_skills),
      ai_rating, ai_feedback, JSON.stringify(ai_upskill_suggestions), original_file,
      function(err) {
        if (err) return reject(err);
        db.get('SELECT * FROM resumes WHERE id = ?', [this.lastID], (err, row) => {
          if (err) return reject(err);
          resolve(row);
        });
      });
    stmt.finalize();
  });
}

function getAllResumes() {
  return new Promise((resolve, reject) => {
    db.all('SELECT id, name, email, original_file, created_at FROM resumes ORDER BY created_at DESC', [], (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

function getResumeById(id) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM resumes WHERE id = ?', [id], (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

module.exports = { saveResume, getAllResumes, getResumeById };
