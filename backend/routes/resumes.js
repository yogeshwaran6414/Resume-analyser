const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/', fileFilter: (req, file, cb) => {
    const filetypes = /pdf/;
    const mimetype = filetypes.test(file.mimetype);
    cb(mimetype ? null : new Error("Only PDF files allowed!"), mimetype);
}});
const { uploadResume, listResumes, getResumeDetails } = require('../controllers/resumeController');

// POST /api/resume/analyze
router.post('/analyze', upload.single('file'), uploadResume);

// GET /api/resumes
router.get('/', listResumes);

// GET /api/resume/:id
router.get('/:id', getResumeDetails);

module.exports = router;
