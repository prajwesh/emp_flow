import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE,
});

export const getJobs = () => api.get('/jobs/');
export const getEmployees = () => api.get('/employees/');
export const getCandidates = () => api.get('/applications/'); // Updated for HR pipeline
export const getNotifications = () => api.get('/notifications/');
export const markAllRead = () => api.post('/notifications/mark_all_read/');

// New Candidate Authentication Flow
export const candidateSignup = (data) => api.post('/candidates/signup/', data);
export const candidateLogin = (data) => api.post('/candidates/login/', data);
export const applyForJob = (data) => api.post('/applications/', data);
export const getApplications = (candidate_id) => api.get(`/applications/track/?candidate_id=${candidate_id}`);

export const updateCandidate = (id, data) => api.patch(`/applications/${id}/`, data);
export const deleteCandidate = (id) => api.delete(`/applications/${id}/`);
export const trackCandidate = (email) => api.get(`/applications/track/?email=${email}`);

export const addEmployee = (data) => api.post('/employees/', data);
export const updateEmployee = (id, data) => api.patch(`/employees/${id}/`, data);
export const deleteEmployee = (id) => api.delete(`/employees/${id}/`);
export const applyLeave = (data) => api.post('/leaves/', data);
export const getLeaves = () => api.get('/leaves/');
export const updateLeaveRequest = (id, status) => api.patch(`/leaves/${id}/`, { status });

export const updateJob = (id, data) => api.patch(`/jobs/${id}/`, data);
export const deleteJob = (id) => api.delete(`/jobs/${id}/`);
export const addJob = (data) => api.post('/jobs/', data);

export default api;
