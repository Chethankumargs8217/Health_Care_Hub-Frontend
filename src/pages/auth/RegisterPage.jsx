import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, Stethoscope, Building2, UserRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { patientAPI, doctorAPI, hospitalAPI } from '../../api/index.js';

const ROLES = [
  { id: 'PATIENT', label: 'Patient', icon: UserRound, color: 'var(--purple)' },
  { id: 'DOCTOR', label: 'Doctor', icon: Stethoscope, color: 'var(--accent3)' },
  { id: 'HOSPITAL', label: 'Hospital', icon: Building2, color: 'var(--warn)' },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('PATIENT');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', specialization: '' });
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (role === 'PATIENT') await patientAPI.register(form);
      else if (role === 'DOCTOR') await doctorAPI.register(form);
      else if (role === 'HOSPITAL') await hospitalAPI.register(form);
      toast.success('Registration successful! You can now log in.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 520 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40, justifyContent: 'center' }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Activity size={20} color="#000" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20 }}>HealthCareHub</span>
        </div>
        <div className="card card-lg">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 6 }}>Create Account</h2>
          <p style={{ color: 'var(--text3)', fontSize: 14, marginBottom: 24 }}>Join the healthcare network</p>
          <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
            {ROLES.map(({ id, label, icon: Icon, color }) => (
              <button key={id} type="button" onClick={() => setRole(id)} style={{
                flex: 1, padding: 10, border: `1px solid ${role === id ? color : 'var(--border)'}`,
                borderRadius: 'var(--radius-sm)', background: role === id ? `${color}20` : 'transparent',
                cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              }}>
                <Icon size={17} color={role === id ? color : 'var(--text3)'} />
                <span style={{ fontSize: 12, fontWeight: 600, color: role === id ? color : 'var(--text3)' }}>{label}</span>
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="John Smith" required /></div>
              <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="email@example.com" required /></div>
            </div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" value={form.password} onChange={e => set('password', e.target.value)} placeholder="Min 8 characters" required /></div>
              <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 9999 999999" /></div>
            </div>
            {role === 'DOCTOR' && (
              <div className="form-group"><label className="form-label">Specialization</label><input className="form-input" value={form.specialization} onChange={e => set('specialization', e.target.value)} placeholder="e.g. Cardiology" /></div>
            )}
            <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading} style={{ marginTop: 8 }}>
              {loading ? 'Creating...' : 'Create Account'}
            </button>
          </form>
          <p style={{ textAlign: 'center', marginTop: 20, color: 'var(--text3)', fontSize: 14 }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
