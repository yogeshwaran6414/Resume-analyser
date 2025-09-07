import React, { useState, useEffect } from 'react';
import { fetchResumes, fetchResumeDetails } from '../api';
import ResumeDetailsModal from './ResumeDetailsModal.jsx';

export default function HistoryTab() {
  const [resumes, setResumes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  
  useEffect(()=>{ fetchResumes().then(setResumes); }, []);

  const openDetails = async id => {
    setLoading(true);
    const result = await fetchResumeDetails(id);
    setDetails(result);
    setModalOpen(true);
    setLoading(false);
  };

  return (
    <div>
      <h3>Analysis History</h3>
      <table className="table-history">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>File</th>
            <th>Created At</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {resumes.map(r=>(
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{r.original_file}</td>
              <td>{new Date(r.created_at).toLocaleString()}</td>
              <td>
                <button className="details-btn" onClick={()=>openDetails(r.id)} disabled={loading}>
                  {loading ? 'Loading...' : 'Details'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ResumeDetailsModal
        open={modalOpen}
        onClose={()=>setModalOpen(false)}
        analysis={details}
      />
    </div>
  );
}
