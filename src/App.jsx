import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/index.js';

// Layout
import AppLayout from './components/Layout/AppLayout.jsx';

// Auth pages
import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard.jsx';
import AdminUsers from './pages/admin/Users.jsx';
import AdminHospitals from './pages/admin/Hospitals.jsx';
import AdminDoctors from './pages/admin/Doctors.jsx';
import AdminPatients from './pages/admin/Patients.jsx';
import AdminRooms from './pages/admin/Rooms.jsx';
import AdminSubscriptions from './pages/admin/Subscriptions.jsx';
import AdminPayments from './pages/admin/Payments.jsx';
import AdminNotifications from './pages/admin/Notifications.jsx';
import AdminSpecializations from './pages/admin/Specializations.jsx';

// Doctor pages
import DoctorDashboard from './pages/doctor/Dashboard.jsx';
import DoctorSchedule from './pages/doctor/Schedule.jsx';
import DoctorPrescriptions from './pages/doctor/Prescriptions.jsx';
import DoctorPatients from './pages/doctor/Patients.jsx';

// Hospital pages
import HospitalDashboard from './pages/hospital/Dashboard.jsx';
import HospitalDoctors from './pages/hospital/Doctors.jsx';
import HospitalRooms from './pages/hospital/Rooms.jsx';

// Patient pages
import PatientDashboard from './pages/patient/Dashboard.jsx';
import PatientPrescriptions from './pages/patient/Prescriptions.jsx';
import PatientLabResults from './pages/patient/LabResults.jsx';

// Finance
import FinancePage from './pages/Finance.jsx';

const ProtectedRoute = ({ children }) => {
  const token = useAuthStore((s) => s.token);
  return token ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const token = useAuthStore((s) => s.token);
  return !token ? children : <Navigate to="/dashboard" replace />;
};

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Protected — wrapped in layout */}
      <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<AdminDashboard />} />

        {/* Admin */}
        <Route path="admin/users" element={<AdminUsers />} />
        <Route path="admin/hospitals" element={<AdminHospitals />} />
        <Route path="admin/doctors" element={<AdminDoctors />} />
        <Route path="admin/patients" element={<AdminPatients />} />
        <Route path="admin/rooms" element={<AdminRooms />} />
        <Route path="admin/subscriptions" element={<AdminSubscriptions />} />
        <Route path="admin/payments" element={<AdminPayments />} />
        <Route path="admin/notifications" element={<AdminNotifications />} />
        <Route path="admin/specializations" element={<AdminSpecializations />} />

        {/* Doctor */}
        <Route path="doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="doctor/schedule" element={<DoctorSchedule />} />
        <Route path="doctor/prescriptions" element={<DoctorPrescriptions />} />
        <Route path="doctor/patients" element={<DoctorPatients />} />

        {/* Hospital */}
        <Route path="hospital/dashboard" element={<HospitalDashboard />} />
        <Route path="hospital/doctors" element={<HospitalDoctors />} />
        <Route path="hospital/rooms" element={<HospitalRooms />} />

        {/* Patient */}
        <Route path="patient/dashboard" element={<PatientDashboard />} />
        <Route path="patient/prescriptions" element={<PatientPrescriptions />} />
        <Route path="patient/lab-results" element={<PatientLabResults />} />

        {/* Finance */}
        <Route path="finance" element={<FinancePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
