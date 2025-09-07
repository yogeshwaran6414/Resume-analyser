const pdfParse = require('pdf-parse');
const fs = require('fs');
const path = require('path');
const { analyzeResumeWithGemini } = require('../services/geminiService');
const { saveResume, getAllResumes, getResumeById } = require('../models/Resume');

async function uploadResume(req, res) {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const pdfPath = req.file.path;

    const dataBuffer = fs.readFileSync(pdfPath);
    const pdfData = await pdfParse(dataBuffer);
    const extractedText = pdfData.text;
    console.log("Extracted text length:", extractedText.length);

    const analysis = await analyzeResumeWithGemini(extractedText);
    console.log("Gemini analysis received:", analysis);

    const savedResume = await saveResume({
      // pass all fields
    });

    res.json({ success: true, analysis: savedResume });
  } catch (err) {
    console.error("Error during resume upload processing:", err);
    if (err.message.includes('Gemini')) {
      return res.status(502).json({ error: err.message });
    }
    return res.status(500).json({ error: err.message });
  }
}


async function listResumes(req, res) {
  try {
    const resumes = await getAllResumes();
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getResumeDetails(req, res) {
  try {
    const id = req.params.id;
    const resume = await getResumeById(id);
    if (!resume) return res.status(404).json({ error: "Not found" });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { uploadResume, listResumes, getResumeDetails };
