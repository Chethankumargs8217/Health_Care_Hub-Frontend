# HealthCareHub — Frontend

Senior-level React + Vite frontend for the HealthCareHub Spring Boot API.
Built with: React 18 · React Router v6 · Axios · Recharts · Zustand · react-hot-toast · Lucide Icons

---

## Quick Start

Prerequisites: Node.js 18+ and Spring Boot backend running on localhost:9092

  unzip healthcarehub-frontend.zip
  cd healthcarehub-frontend
  npm install
  npm run dev

Open http://localhost:3000

---

## Login Credentials (Demo)

  Admin    → admin@healthcarehub.com    / admin123
  Doctor   → doctor@healthcarehub.com   / doctor123
  Hospital → hospital@healthcarehub.com / hosp123
  Patient  → patient@healthcarehub.com  / patient123

Admin uses mock token for demo. All other roles call the real API.

---

## Project Structure

  src/
  ├── api/index.js              ← All 107 API endpoints (9 controllers)
  ├── components/
  │   ├── Layout/               ← Sidebar, Topbar, AppLayout
  │   └── UI/Modal.jsx
  ├── hooks/useFetch.js
  ├── pages/
  │   ├── auth/                 ← Login, Register
  │   ├── admin/                ← Dashboard, Users, Hospitals, Doctors,
  │   │                            Patients, Rooms, Subscriptions,
  │   │                            Payments, Notifications, Specializations
  │   ├── doctor/               ← Dashboard, Schedule, Prescriptions, Patients
  │   ├── hospital/             ← Dashboard, Doctors, Rooms
  │   ├── patient/              ← Dashboard, Prescriptions, LabResults
  │   └── Finance.jsx
  ├── store/index.js            ← Zustand auth + UI state
  ├── App.jsx                   ← Role-protected routes
  └── index.css                 ← Full design system (CSS variables)

---

## API Integration

All 107 endpoints defined in src/api/index.js:
  authAPI (3) · adminAPI (31) · doctorAPI (26) · hospitalAPI (15)
  patientAPI (14) · dashboardAPI (5) · financeAPI (4) · subscriptionAPI (9)

JWT token auto-attached via Axios interceptor. Mock fallback data on every page
so UI works even when backend is offline.

---

## Production Build

  npm run build   # outputs to dist/

Nginx proxy snippet:
  location /api/ { proxy_pass http://localhost:9092/api/; }
  location /     { try_files $uri $uri/ /index.html; }
