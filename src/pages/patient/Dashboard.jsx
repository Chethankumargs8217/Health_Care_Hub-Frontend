import React, { useState, useEffect } from 'react';
import { Heart, FileText, FlaskConical, Activity, Calendar, RefreshCw } from 'lucide-react';
import { patientAPI } from '../../api/index.js';
import { useAuthStore } from '../../store/index.js';

const MOCK_HISTORY = [
  { id: 1, date: '2025-04-01', doctor: 'Dr. Arjun Sharma', hospital: 'City General', diagnosis: 'Hypertension', treatment: 'Medication', status: 'Active' },
  { id: 2, date: '2025-03-15', doctor: 'Dr. Priya Nair', hospital: 'Apollo Medical', diagnosis: 'Migraine', treatment: 'Rest + Medication', status: 'Resolved' },
  { id: 3, date: '2025-02-20', doctor: 'Dr. Suresh Patel', hospital: 'Greenview', diagnosis: 'Vitamin D Deficiency', treatment: 'Supplements', status: 'Resolved' },
];

const MOCK_VITALS = [
  { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'Normal', color: 'var(--accent3)' },
  { label: 'Heart Rate', value: '72', unit: 'bpm', status: 'Normal', color: 'var(--accent3)' },
  { label: 'Blood Sugar', value: '105', unit: 'mg/dL', status: 'Normal', color: 'var(--accent3)' },
  { label: 'Temperature', value: '98.6', unit: '°F', status: 'Normal', color: 'var(--accent3)' },
  { label: 'SpO2', value: '98', unit: '%', status: 'Normal', color: 'var(--accent3)' },
  { label: 'Weight', value: '72', unit: 'kg', status: 'Stable', color: 'var(--accent)' },
];

export default function PatientDashboard() {
  const { user } = useAuthStore();
  const [history, setHistory] = useState(MOCK_HISTORY);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const res = await patientAPI.getMedicalHistory(user.id);
      if (Array.isArray(res.data) && res.data.length) setHistory(res.data);
    } catch { } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Health Dashboard</h1>
          <p className="page-subtitle">Welcome back, {user?.name || 'Patient'}</p>
        </div>
        <button className="btn btn-ghost" onClick={load} disabled={loading}><RefreshCw size={15} className={loading ? 'spin' : ''} /> Refresh</button>
      </div>

      <div className="grid-4 mb-6">
        {[
          { label: 'Medical Records', value: history.length, icon: FileText, color: 'accent' },
          { label: 'Active Conditions', value: history.filter(h => h.status === 'Active').length, icon: Activity, color: 'warn' },
          { label: 'Upcoming Appts', value: 2, icon: Calendar, color: 'green' },
          { label: 'Health Score', value: '87%', icon: Heart, color: 'purple' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: 28 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card mb-6">
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Latest Vitals</h3>
        <div className="grid-3" style={{ gap: 12 }}>
          {MOCK_VITALS.map(v => (
            <div key={v.label} style={{ background: 'var(--bg2)', borderRadius: 10, padding: '14px 16px', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>{v.label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: v.color }}>{v.value} <span style={{ fontSize: 12, fontWeight: 400, color: 'var(--text3)' }}>{v.unit}</span></div>
              </div>
              <span className="badge badge-green" style={{ fontSize: 10 }}>{v.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Medical History</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {history.map(h => (
            <div key={h.id} style={{ display: 'flex', gap: 14, padding: '12px 14px', background: 'var(--bg2)', borderRadius: 10, border: '1px solid var(--border)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Activity size={18} color="var(--accent)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, color: 'var(--text)', fontSize: 14 }}>{h.diagnosis}</span>
                  <span className={`badge ${h.status === 'Active' ? 'badge-warn' : 'badge-green'}`} style={{ fontSize: 10 }}>{h.status}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text3)', display: 'flex', gap: 12 }}>
                  <span>{h.doctor}</span><span>·</span><span>{h.hospital}</span><span>·</span><span>{h.date}</span>
                </div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--accent2)' }}>{h.treatment}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
