import React, { useEffect, useState } from 'react';
import { Users, Calendar, FileText, Star, Activity, TrendingUp } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuthStore } from '../../store/index.js';
import { doctorAPI } from '../../api/index.js';

const MOCK_PATIENTS_BY_MONTH = [
  { month: 'Sep', count: 38 }, { month: 'Oct', count: 45 }, { month: 'Nov', count: 52 },
  { month: 'Dec', count: 41 }, { month: 'Jan', count: 58 }, { month: 'Feb', count: 63 },
];
const MOCK_SCHEDULE = [
  { time: '09:00', patient: 'Priya Nair', type: 'Follow-up', status: 'CONFIRMED' },
  { time: '10:00', patient: 'Rahul Verma', type: 'New Patient', status: 'CONFIRMED' },
  { time: '11:30', patient: 'Kavya Reddy', type: 'Consultation', status: 'PENDING' },
  { time: '14:00', patient: 'Suresh Kumar', type: 'Post-op', status: 'CONFIRMED' },
];

const Tip = ({ active, payload, label }) => active && payload?.length ? (
  <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 8, padding: '10px 14px', fontSize: 13 }}>
    <p style={{ color: 'var(--text2)', marginBottom: 4 }}>{label}</p>
    {payload.map(p => <p key={p.name} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value}</p>)}
  </div>
) : null;

export default function DoctorDashboard() {
  const user = useAuthStore(s => s.user);
  const [patientsData] = useState(MOCK_PATIENTS_BY_MONTH);
  const [todaySchedule] = useState(MOCK_SCHEDULE);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {user?.name || 'Doctor'}</h1>
          <p className="page-subtitle">Here's your overview for today</p>
        </div>
      </div>

      <div className="grid-4 mb-6">
        {[
          { label: "Today's Patients", value: todaySchedule.length, icon: Users, color: 'accent', change: '2 pending' },
          { label: 'This Month', value: 63, icon: TrendingUp, color: 'green', change: '+8 vs last month' },
          { label: 'Prescriptions', value: 128, icon: FileText, color: 'purple', change: 'This month' },
          { label: 'Avg Rating', value: '4.8★', icon: Star, color: 'warn', change: 'From 94 reviews' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-sub" style={{ color: 'var(--text2)' }}>{s.change}</div>
            <div className="stat-icon" style={{ background: `var(--${s.color === 'green' ? 'accent3' : s.color}-dim)` }}>
              <s.icon size={18} color={`var(--${s.color === 'green' ? 'accent3' : s.color})`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2 mb-6">
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Patients Seen (Monthly)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={patientsData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<Tip />} />
              <Bar dataKey="count" fill="var(--accent)" radius={[6,6,0,0]} name="Patients" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Today's Schedule</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {todaySchedule.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 14px', background: 'var(--bg3)', borderRadius: 8, border: `1px solid ${s.status === 'CONFIRMED' ? 'var(--border)' : 'rgba(255,140,66,0.3)'}` }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)', fontWeight: 600, minWidth: 44 }}>{s.time}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, color: 'var(--text)', fontSize: 14 }}>{s.patient}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{s.type}</div>
                </div>
                <span className={`badge badge-${s.status === 'CONFIRMED' ? 'green' : 'warn'}`}>{s.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
