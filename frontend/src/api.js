import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function uploadResume(file) {
    const formData = new FormData();
    formData.append('file', file);
    const res = await axios.post(`${API_URL}/api/resume/analyze`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
}

export async function fetchResumes() {
    const res = await axios.get(`${API_URL}/api/resumes`);
    return res.data;
}

export async function fetchResumeDetails(id) {
    const res = await axios.get(`${API_URL}/api/resume/${id}`);
    return res.data;
}
