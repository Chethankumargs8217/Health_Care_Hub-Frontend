import axios from 'axios';

const BASE_URL = 'http://localhost:9092/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor - attach JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hch_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor - handle 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('hch_token');
      localStorage.removeItem('hch_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── AUTH ─────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  sendOtp: (data) => api.post('/auth/send-otp', data),
  verifyOtp: (otp, data) => api.post(`/auth/verify-otp?otp=${otp}`, data),
};

// ─── ADMIN ────────────────────────────────────────────
export const adminAPI = {
  // Users
  getUsers: () => api.get('/admin/users'),
  getUserById: (id) => api.get(`/admin/users/${id}`),
  // Doctors
  approveDoctor: (id) => api.put(`/admin/doctors/${id}/approve`),
  rejectDoctor: (id) => api.put(`/admin/doctors/${id}/reject`),
  deleteDoctor: (id) => api.delete(`/admin/doctors/${id}`),
  // Hospitals
  getHospitals: () => api.get('/admin/hospitals'),
  getHospitalById: (id) => api.get(`/admin/hospitals/${id}`),
  approveHospital: (id) => api.put(`/admin/hospitals/${id}/approve`),
  deleteHospital: (id) => api.delete(`/admin/hospitals/${id}`),
  getHospitalCredentials: (id) => api.get(`/admin/hospitals/${id}/credentials`),
  resetHospitalPassword: (id) => api.put(`/admin/hospitals/${id}/reset-password`),
  // Patients
  getPatients: () => api.get('/admin/patients'),
  getPatientById: (id) => api.get(`/admin/patients/${id}`),
  deletePatient: (id) => api.delete(`/admin/patients/${id}`),
  // Specializations
  addSpecialization: (data) => api.post('/admin/specialization', data),
  getSpecializations: () => api.get('/admin/specializations'),
  deleteSpecialization: (id) => api.delete(`/admin/specialization/${id}`),
  // Payments
  getPayments: () => api.get('/admin/payments'),
  // Notifications
  getNotifications: () => api.get('/admin/notifications'),
  sendNotification: (data) => api.post('/admin/notifications', data),
  // Rooms
  createRoom: (data) => api.post('/admin/rooms', data),
  getRooms: () => api.get('/admin/rooms'),
  getRoomByNumber: (num) => api.get(`/admin/rooms/${num}`),
  updateRoom: (num, data) => api.put(`/admin/rooms/${num}`, data),
  deleteRoom: (num) => api.delete(`/admin/rooms/${num}`),
  updateRoomStatus: (num, data) => api.patch(`/admin/rooms/${num}/status`, data),
  getRoomsByHospital: (hospitalId) => api.get(`/admin/rooms/hospital/${hospitalId}`),
  // Subscriptions
  getExpiringSoon: () => api.get('/admin/subscriptions/expiring-soon'),
  suspendSubscription: (hospitalId) => api.post(`/admin/subscriptions/${hospitalId}/suspend`),
  reactivateSubscription: (id) => api.patch(`/admin/subscriptions/${id}/reactivate`),
  sendReminder: (hospitalId) => api.post(`/admin/subscriptions/${hospitalId}/reminder`),
};

// ─── DOCTORS ──────────────────────────────────────────
export const doctorAPI = {
  register: (data) => api.post('/doctors/register', data),
  addDoctor: (data) => api.post('/doctors/addDoctor', data),
  signIn: (data) => api.post('/doctors/signin', data),
  signOut: (id) => api.put(`/doctors/signout`),
  getById: (id) => api.get(`/doctors/${id}`),
  update: (id, data) => api.patch(`/doctors/${id}`, data),
  filterBySpec: (spec) => api.get(`/doctors/filter?specialization=${spec}`),
  search: (name) => api.get(`/doctors/search?name=${name}`),
  getBySpec: (spec) => api.get(`/doctors/specializations?specialization=${spec}`),
  getStatus: (id) => api.get(`/doctors/${id}/status`),
  updateStatus: (id, status) => api.put(`/doctors/${id}/status?status=${status}`),
  getAvailability: (id) => api.get(`/doctors/${id}/availability`),
  setAvailability: (data) => api.post('/doctors/availability', data),
  createSchedule: (id, data) => api.post(`/doctors/${id}/schedule`, data),
  getSchedules: (id) => api.get(`/doctors/${id}/schedules`),
  updateScheduleStatus: (scheduleId, data) => api.put(`/doctors/schedule/${scheduleId}/status`, data),
  addPrescription: (data) => api.post('/doctors/addprescription', data),
  getPatientHistory: (id) => api.get(`/doctors/${id}/patienthistory`),
  getReviews: (id) => api.get(`/doctors/${id}/reviews`),
  getCurePercentage: (id) => api.get(`/doctors/${id}/curepercentage`),
  getDoctorDetails: (docId, hospId) => api.get(`/doctors/getDoctorDetails/${docId}/${hospId}`),
  updateDoctorDetails: (data) => api.put('/doctors/updateDoctorDetails', data),
  deleteDoctorDetails: (id) => api.delete(`/doctors/deleteDoctorDetails?doctorId=${id}`),
  getByHospital: (hospId) => api.get(`/doctors/hospital/${hospId}`),
  getHospitalDoctors: (hospId) => api.get(`/doctors/hospitals/${hospId}/doctors`),
  getPatientsSeen: (docId, month) => api.get(`/doctors/patients-seen/${docId}/${month}`),
};

// ─── HOSPITALS ────────────────────────────────────────
export const hospitalAPI = {
  register: (data) => api.post('/hospital/register', data),
  login: (data) => api.post('/hospital/login', data),
  getAll: () => api.get('/hospital'),
  getById: (id) => api.get(`/hospital/${id}`),
  getList: () => api.get('/hospital/list'),
  search: (name) => api.get(`/hospital/search?name=${name}`),
  searchByName: (name) => api.get(`/hospital/searchByName?hospitalName=${name}`),
  sort: (sortBy) => api.get(`/hospital/sort?sortBy=${sortBy}`),
  filter: (spec) => api.get(`/hospital/filter?specialization=${spec}`),
  getStats: (id) => api.get(`/hospital/${id}/stats`),
  getWeeklyActivity: (id) => api.get(`/hospital/${id}/weekly-activity`),
  getReviews: (id) => api.get(`/hospital/${id}/reviews`),
  addMedicine: (data) => api.post('/hospital/medicine/add', data),
  addRooms: (id, data) => api.post(`/hospital/${id}/rooms`, data),
  getAvailableRooms: (id) => api.get(`/hospital/${id}/available-rooms`),
};

// ─── PATIENTS ─────────────────────────────────────────
export const patientAPI = {
  register: (data) => api.post('/patient/register', data),
  update: (id, data) => api.put(`/patient/update/${id}`, data),
  delete: (id) => api.delete(`/patient/delete/${id}`),
  login: (data) => api.post('/patient/login', data),
  logout: () => api.post('/patient/logout'),
  forgotPassword: (data) => api.post('/patient/forgot-password', data),
  resetPassword: (data) => api.post('/patient/reset-password', data),
  getMedicalHistory: (id) => api.get(`/patient/${id}/medical-history`),
  getPrescription: (id) => api.get(`/patient/get/prescriptions/${id}`),
  getPrescriptionMedicines: (id) => api.get(`/patient/get/prescriptionmedicine/${id}`),
  admit: (data) => api.post('/patient/admissions/admit', data),
  getLabResults: (id) => api.get(`/patient/lab-results/patient/${id}`),
  getDoctorReviews: (docId) => api.get(`/patient/doctors/${docId}/reviews`),
  addHospitalReview: (patientId, hospitalId, data) =>
    api.post(`/patient/${patientId}/hospitals/${hospitalId}/review`, data),
};

// ─── DASHBOARD ────────────────────────────────────────
export const dashboardAPI = {
  getSummary: () => api.get('/dashboard/summary'),
  getAdmissionsDischarges: () => api.get('/dashboard/admissions-discharges'),
  getSpecializations: () => api.get('/dashboard/specializations'),
  getSurgeriesEmergencies: () => api.get('/dashboard/surgeries-emergencies'),
  getHospitalOverview: () => api.get('/dashboard/hospital-overview'),
};

// ─── FINANCE ──────────────────────────────────────────
export const financeAPI = {
  getDaily: () => api.get('/finance/revenue/daily'),
  getMonthly: () => api.get('/finance/revenue/monthly'),
  getYearly: () => api.get('/finance/revenue/yearly'),
  getSummary: () => api.get('/finance/revenue/summary'),
};

// ─── SUBSCRIPTIONS ────────────────────────────────────
export const subscriptionAPI = {
  getAll: () => api.get('/subscriptions'),
  renew: (id) => api.put(`/subscriptions/${id}/renew`),
  update: (id, data) => api.put(`/subscriptions/${id}`, data),
  upgrade: (id, data) => api.patch(`/subscriptions/${id}/upgrade`, data),
  downgrade: (id, data) => api.patch(`/subscriptions/${id}/downgrade`, data),
  extend: (id, data) => api.patch(`/subscriptions/${id}/extend`, data),
  getHistory: (id) => api.get(`/subscriptions/${id}/history`),
  getStatus: (id) => api.get(`/subscriptions/${id}/status`),
  makePayment: (data) => api.post('/subscriptions/payment', data),
};

export default api;
