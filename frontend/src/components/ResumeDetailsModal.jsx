import React from 'react';

const displayList = arr => arr?.length ? <ul>{arr.map((v,i)=><li key={i}>{v}</li>)}</ul> : '-';

export default function ResumeDetailsModal({ open, onClose, analysis }) {
  if (!open || !analysis) return null;
  return (
    <div className="resume-modal-backdrop">
      <div className="resume-modal-content">
        <button className="modal-close-btn" onClick={onClose}>Close</button>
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
    </div>
  );
}
