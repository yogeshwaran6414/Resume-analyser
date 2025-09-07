import React, { useState } from 'react';
import { uploadResume } from '../api';

export default function AnalysisTab() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = e => {
    setSelectedFile(e.target.files[0]);
    setAnalysis(null);
    setError('');
  };

  const handleUpload = async e => {
    e.preventDefault();
    if (!selectedFile) return;
    setLoading(true); setError('');
    try {
      const res = await uploadResume(selectedFile);
      setAnalysis(res.analysis);
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed.');
    }
    setLoading(false);
  };

  const displayList = arr => arr?.length ? <ul>{arr.map((v,i)=><li key={i}>{v}</li>)}</ul> : '-';

  return (
    <div>
      <form className="form-upload" onSubmit={handleUpload}>
        <input type="file" accept="application/pdf" onChange={handleFileChange} />
        <button className="upload-btn" type="submit" disabled={loading || !selectedFile}>
          {loading ? 'Analyzing...' : 'Analyze Resume'}
        </button>
        {error && <div className="error-msg">{error}</div>}
      </form>
      {analysis && (
        <div className="analysis-card">
          <h3>Personal Details</h3>
          <div>Name: {analysis.name || '-'}</div>
          <div>Email: {analysis.email || '-'}</div>
          <div>Phone: {analysis.phone || '-'}</div>
          <div>LinkedIn: {analysis.linkedin || '-'}</div>
          <div>Portfolio: {analysis.portfolio || '-'}</div>
          <hr/>
          <div><b>Summary:</b> {analysis.summary || '-'}</div>
          <h4>Work Experience</h4>
          {analysis.work_experience && analysis.work_experience.length > 0
            ? <ul>{JSON.parse(analysis.work_experience).map((exp,i)=>(
                <li key={i}>{exp.title} at {exp.company} ({exp.dates})<br/>{exp.description}</li>
            ))}</ul>
            : '-'}
          <h4>Education</h4>
          {analysis.education && analysis.education.length > 0
            ? <ul>{JSON.parse(analysis.education).map((edu,i)=>
                <li key={i}>{edu.degree} at {edu.institution} ({edu.dates})</li>
            )}</ul>
            : '-'}
          <h4>Projects</h4>
          {analysis.projects && analysis.projects.length > 0
            ? <ul>{JSON.parse(analysis.projects).map((proj,i)=>
                <li key={i}>{proj.title}: {proj.summary}</li>
            )}</ul>
            : '-'}
          <h4>Certifications</h4>
          {analysis.certifications && analysis.certifications.length > 0
            ? <ul>{JSON.parse(analysis.certifications).map((cert,i)=>
                <li key={i}>{cert}</li>
            )}</ul>
            : '-'}
          <h4>Skills</h4>
          <div>Technical: {displayList(analysis.technical_skills)}</div>
          <div>Soft: {displayList(analysis.soft_skills)}</div>
          <h4>AI Feedback</h4>
          <div>Resume Rating: <b>{analysis.ai_rating || '-'}</b></div>
          <div>Feedback: {analysis.ai_feedback || '-'}</div>
          <div>Upskill Suggestions: {displayList(analysis.ai_upskill_suggestions)}</div>
        </div>
      )}
    </div>
  );
}
