import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Building2, Stethoscope, UserRound,
  BedDouble, CreditCard, Bell, Tags, DollarSign, Calendar,
  FileText, FlaskConical, ChevronDown, ChevronRight,
  LogOut, Activity, Shield, Heart
} from 'lucide-react';
import { useAuthStore } from '../../store/index.js';
import toast from 'react-hot-toast';

const NAV = [
  {
    section: 'Overview',
    items: [{ icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' }],
  },
  {
    section: 'Administration',
    role: 'ADMIN',
    items: [
      { icon: Users, label: 'Users', to: '/admin/users' },
      { icon: Building2, label: 'Hospitals', to: '/admin/hospitals' },
      { icon: Stethoscope, label: 'Doctors', to: '/admin/doctors' },
      { icon: UserRound, label: 'Patients', to: '/admin/patients' },
      { icon: BedDouble, label: 'Rooms', to: '/admin/rooms' },
      { icon: Tags, label: 'Specializations', to: '/admin/specializations' },
      { icon: Shield, label: 'Subscriptions', to: '/admin/subscriptions' },
      { icon: CreditCard, label: 'Payments', to: '/admin/payments' },
      { icon: Bell, label: 'Notifications', to: '/admin/notifications' },
    ],
  },
  {
    section: 'Doctor Portal',
    role: 'DOCTOR',
    items: [
      { icon: Activity, label: 'My Dashboard', to: '/doctor/dashboard' },
      { icon: Calendar, label: 'Schedule', to: '/doctor/schedule' },
      { icon: FileText, label: 'Prescriptions', to: '/doctor/prescriptions' },
      { icon: Users, label: 'My Patients', to: '/doctor/patients' },
    ],
  },
  {
    section: 'Hospital Portal',
    role: 'HOSPITAL',
    items: [
      { icon: Building2, label: 'Overview', to: '/hospital/dashboard' },
      { icon: Stethoscope, label: 'Doctors', to: '/hospital/doctors' },
      { icon: BedDouble, label: 'Rooms', to: '/hospital/rooms' },
    ],
  },
  {
    section: 'Patient Portal',
    role: 'PATIENT',
    items: [
      { icon: Heart, label: 'My Health', to: '/patient/dashboard' },
      { icon: FileText, label: 'Prescriptions', to: '/patient/prescriptions' },
      { icon: FlaskConical, label: 'Lab Results', to: '/patient/lab-results' },
    ],
  },
  {
    section: 'Finance',
    items: [{ icon: DollarSign, label: 'Revenue', to: '/finance' }],
  },
];

export default function Sidebar({ collapsed }) {
  const { user, role, logout } = useAuthStore();
  const navigate = useNavigate();
  const [collapsed_sections, setCollapsed] = useState({});

  const toggleSection = (section) => {
    setCollapsed((p) => ({ ...p, [section]: !p[section] }));
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'HH';

  return (
    <aside
      style={{
        width: collapsed ? '68px' : '240px',
        background: 'var(--bg2)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        transition: 'width 0.25s ease',
        overflow: 'hidden',
        flexShrink: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <div style={{ padding: collapsed ? '20px 14px' : '24px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Activity size={18} color="#000" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--text)', letterSpacing: '-0.02em' }}>HealthCare</div>
            <div style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Hub</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 0' }}>
        {NAV.map((group) => {
          if (group.role && role !== group.role && role !== 'ADMIN') return null;
          const isColl = collapsed_sections[group.section];
          return (
            <div key={group.section} style={{ marginBottom: 4 }}>
              {!collapsed && (
                <button
                  onClick={() => toggleSection(group.section)}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '6px 20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}
                >
                  {group.section}
                  {isColl ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
                </button>
              )}
              {!isColl && group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  title={collapsed ? item.label : undefined}
                  style={({ isActive }) => ({
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: collapsed ? '10px 17px' : '9px 20px',
                    margin: '1px 8px', borderRadius: 'var(--radius-sm)',
                    textDecoration: 'none',
                    background: isActive ? 'var(--accent-dim)' : 'transparent',
                    color: isActive ? 'var(--accent)' : 'var(--text2)',
                    fontSize: 14, fontWeight: isActive ? 600 : 400,
                    borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                    transition: 'all 0.15s',
                  })}
                >
                  <item.icon size={16} style={{ flexShrink: 0 }} />
                  {!collapsed && <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.label}</span>}
                </NavLink>
              ))}
            </div>
          );
        })}
      </nav>

      {/* User / Logout */}
      <div style={{ padding: collapsed ? '12px 10px' : '16px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="avatar" style={{ flexShrink: 0 }}>{initials}</div>
        {!collapsed && (
          <>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'User'}</div>
              <div style={{ fontSize: 11, color: 'var(--text3)' }}>{role || 'Admin'}</div>
            </div>
            <button onClick={handleLogout} className="btn btn-icon btn-ghost" title="Logout" style={{ flexShrink: 0 }}>
              <LogOut size={15} />
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
