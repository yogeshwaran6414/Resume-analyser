
# Resume Analyzer

AI-powered full-stack web application for automatic resume analysis and actionable upskilling feedback.

---

## 🚀 Project Overview

Resume Analyzer lets users upload resumes (PDF) and receive AI-generated feedback, suggestions for improvement, and structured extraction of details (skills, experience, education, and more). All past analyses are stored and displayed in a historical viewer for tracking progress.

---

## 🛠 Technology Stack

- **Frontend:** React.js + Vite
- **Backend:** Node.js + Express.js
- **Database:** PostgreSQL (recommended; SQLite alternative available)
- **LLM Integration:** Google Gemini 1.0 Pro via Vertex AI REST API
- **PDF Parsing:** pdf-parse
- **File Uploads:** multer
- **API Calls:** axios
- **Environment:** .env configuration

---

## 🌟 Features

- **Resume Upload & Live Analysis:** Upload PDF files and receive structured feedback and improvement suggestions instantly.
- **AI Feedback:** Resume rating, improvement areas, upskilling guidance via Gemini LLM.
- **Historical Viewer:** Table view of all previous analyses; open modal for detailed analysis per resume.
- **User-friendly, responsive UI:** Intuitive tabs and attractive visual design.
- **Robust error handling:** Handles invalid files, API errors, and corrupted PDFs gracefully.

---

## 📂 Folder Structure

resume-analyzer/
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── services/
│ ├── uploads/
│ ├── app.js / server.js
│ ├── .env
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── App.jsx
│ │ ├── App.css
│ │ ├── api.js
│ │ ├── main.jsx
│ ├── .env
├── sample_data/
│ └── (Add sample PDF resumes here)
├── screenshots/
│ └── (Add UI screenshots here)
└── README.md

text

---

## ⚡ Quickstart & Setup

### 1. Clone the Repository
https://github.com/yogeshwaran6414/Resume-analyser

cd resume-analyzer

text

### 2. Backend Setup

- Go to `backend/` folder:
    - Install dependencies:
        ```
        npm install
        ```
    - Create and populate `.env`:
        ```
        PORT=5000
        DB_USER=your_postgres_user
        DB_HOST=localhost
        DB_DATABASE=your_db_name
        DB_PASSWORD=your_postgres_password
        DB_PORT=5432
        GEMINI_API_KEY=your_gemini_api_key
        GCP_PROJECT_ID=your_google_project_id
        ```
    - Ensure your database is created and schema is loaded (see below).
    - Start backend server:
        ```
        npm start
        ```

### 3. Frontend Setup

- Go to `frontend/` folder:
    - Install dependencies:
        ```
        npm install
        ```
    - Set API base URL in `.env`:
        ```
        VITE_API_URL=http://localhost:5000
        ```
    - Start frontend:
        ```
        npm run dev
        ```

### 4. Database Schema (PostgreSQL)

Copy and run this in your database:
CREATE TABLE resumes (
id SERIAL PRIMARY KEY,
file_name VARCHAR(255) NOT NULL,
uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
name VARCHAR(255),
email VARCHAR(255),
phone VARCHAR(50),
linkedin_url VARCHAR(255),
portfolio_url VARCHAR(255),
summary TEXT,
work_experience JSONB,
education JSONB,
technical_skills JSONB,
soft_skills JSONB,
projects JSONB,
certifications JSONB,
resume_rating INTEGER,
improvement_areas TEXT,
upskill_suggestions JSONB
);

text

---

## 🧑‍💻 Usage Guide

1. Start backend and frontend servers.
2. Open the app in your browser: [`http://localhost:5173`](http://localhost:5173)
3. **Tab 1:** Upload a PDF resume. View AI-powered analysis and suggested upskilling.
4. **Tab 2:** View all past analyses, open any for detailed feedback.
5. Use sample resumes from `sample_data/` for testing.
6. See screenshots in `screenshots/` for reference UI views.

---

## 🛡 Troubleshooting

- **502 or 404 errors:** Check Gemini API key, project ID, API endpoint, and Google Cloud Vertex AI API permissions.
- **Invalid file:** Ensure resume file is in PDF format.
- **Database connection issues:** Confirm DB credentials in `.env` and schema setup.
- **PDF parsing error:** Test with simple text resumes before using complex layouts.

---

## 📸 Screenshots

Add visual references in the `screenshots/` folder for:
- Resume upload UI
- Analysis result view
- Historical table
- Details modal

---

## 📝 Credits & References

- [Node.js Documentation](https://nodejs.org/en/docs/)
- [Express.js](https://expressjs.com/)
- [React](https://react.dev/)
- [@google/generative-ai Vertex AI Docs](https://cloud.google.com/vertex-ai/docs/generative-ai/overview)
- [pdf-parse](https://www.npmjs.com/package/pdf-parse)
- [multer](https://github.com/expressjs/multer)
- DeepKlarity assignment reference

---

## 🏆 License

MIT License (change as appropriate)

---

**Created by [YOUR NAME / DeepKlarity Assignment]**
