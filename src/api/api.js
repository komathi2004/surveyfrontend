import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// AUTH
export const login = (data) => api.post('/auth/login', data);
export const sendOTP = (mobile) => api.post('/auth/send-otp', { mobile });
export const verifyOTP = (data) => api.post('/auth/verify-otp', data);
export const getMe = () => api.get('/auth/me');
export const logout = () => api.post('/auth/logout');
export const getAllUsers = (params) => api.get('/auth/users', { params });
export const createUser = (data) => api.post('/auth/register', data);
export const updateUser = (id, data) => api.put(`/auth/users/${id}`, data);

// LEADS
export const getLeads = (params) => api.get('/leads', { params });
export const getLead = (id) => api.get(`/leads/${id}`);
export const createLead = (data) => api.post('/leads', data);
export const updateLead = (id, data) => api.put(`/leads/${id}`, data);
export const deleteLead = (id) => api.delete(`/leads/${id}`);
export const assignLead = (id, surveyorId) => api.post(`/leads/${id}/assign`, { surveyorId });

// SURVEYS
export const getSurveys = (params) => api.get('/surveys', { params });
export const getSurvey = (id) => api.get(`/surveys/${id}`);
export const scheduleSurvey = (data) => api.post('/surveys', data);
export const startSurvey = (id, data) => api.put(`/surveys/${id}/start`, data);
export const submitSurvey = (id, formData) =>
  api.put(`/surveys/${id}/submit`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const reassignSurvey = (id, surveyorId) => api.put(`/surveys/${id}/reassign`, { surveyorId });

// DASHBOARD
export const getManagerDashboard = (params) => api.get('/dashboard/manager', { params });
export const getStakeholderDashboard = () => api.get('/dashboard/stakeholder');
export const getSurveyorDashboard = () => api.get('/dashboard/surveyor');

// ATTENDANCE
export const getAttendance = (params) => api.get('/attendance', { params });
export const checkIn = (data) => api.post('/attendance/checkin', data);
export const checkOut = (id, data) => api.put(`/attendance/${id}/checkout`, data);
export const swapEngineer = (data) => api.post('/attendance/swap-engineer', data);

// NOTIFICATIONS
export const getNotifications = (params) => api.get('/notifications', { params });
export const markRead = (id) => api.put(`/notifications/${id}/read`);
export const markAllRead = () => api.put('/notifications/read-all');
export const deleteNotification = (id) => api.delete(`/notifications/${id}`);

// REPORTS
export const getSurveyStatusReport = (format = 'excel', token) => 
  api.get(`/reports/survey-status?format=${format}&token=${token}`);
export const getSurveyorPerformanceReport = (format = 'excel', token) => 
  api.get(`/reports/surveyor-performance?format=${format}&token=${token}`);
export const getDisputeReport = (format = 'excel', token) => 
  api.get(`/reports/disputes?format=${format}&token=${token}`);
export const getOutOfScopeReport = (format = 'excel', token) => 
  api.get(`/reports/out-of-scope?format=${format}&token=${token}`);
export const getAttendanceReport = (format = 'excel', token) => 
  api.get(`/reports/attendance?format=${format}&token=${token}`);
export const getEngineerActivityReport = (format = 'excel', token) => 
  api.get(`/reports/engineer-activity?format=${format}&token=${token}`);

export default api;