import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Search, Bell } from 'lucide-react';
import { useUIStore } from '../../store/index.js';

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/admin/users': 'User Management',
  '/admin/hospitals': 'Hospital Management',
  '/admin/doctors': 'Doctor Management',
  '/admin/patients': 'Patient Records',
  '/admin/rooms': 'Room Management',
  '/admin/specializations': 'Specializations',
  '/admin/subscriptions': 'Subscriptions',
  '/admin/payments': 'Payment History',
  '/admin/notifications': 'Notifications',
  '/doctor/dashboard': 'Doctor Dashboard',
  '/doctor/schedule': 'My Schedule',
  '/doctor/prescriptions': 'Prescriptions',
  '/doctor/patients': 'My Patients',
  '/hospital/dashboard': 'Hospital Overview',
  '/hospital/doctors': 'Hospital Doctors',
  '/hospital/rooms': 'Room Availability',
  '/patient/dashboard': 'My Health Dashboard',
  '/patient/prescriptions': 'My Prescriptions',
  '/patient/lab-results': 'Lab Results',
  '/finance': 'Revenue & Finance',
};

export default function Topbar() {
  const { toggleSidebar } = useUIStore();
  const location = useLocation();
  const [searchFocused, setSearchFocused] = useState(false);
  const title = PAGE_TITLES[location.pathname] || 'HealthCareHub';
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <header style={{
      height: '64px', background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', padding: '0 24px', gap: 16, flexShrink: 0,
    }}>
      <button onClick={toggleSidebar} className="btn btn-icon btn-ghost">
        <Menu size={18} />
      </button>

      <div style={{ flex: 1, minWidth: 0 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text)', lineHeight: 1 }}>{title}</h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{dateStr}</p>
      </div>

      {/* Search */}
      <div className="search-bar" style={{ width: 260 }}>
        <Search size={15} />
        <input
          className="form-input"
          placeholder="Search patients, doctors..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          style={{ height: 36, paddingLeft: 36, fontSize: 13 }}
        />
      </div>

      {/* Notifications bell */}
      <button className="btn btn-icon btn-ghost" style={{ position: 'relative' }}>
        <Bell size={17} />
        <span style={{
          position: 'absolute', top: 4, right: 4, width: 8, height: 8,
          borderRadius: '50%', background: 'var(--danger)', border: '2px solid var(--bg2)',
        }} />
      </button>

      {/* Live indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: 'var(--accent3-dim)', borderRadius: 20, border: '1px solid rgba(0,255,136,0.2)' }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent3)', animation: 'pulse 2s infinite' }} />
        <span style={{ fontSize: 11, color: 'var(--accent3)', fontWeight: 600, letterSpacing: '0.06em' }}>LIVE</span>
      </div>
    </header>
  );
}
