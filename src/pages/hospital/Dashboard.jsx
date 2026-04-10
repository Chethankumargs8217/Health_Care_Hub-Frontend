import React, { useEffect, useState } from 'react';
import { Building2, Users, BedDouble, Star, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { hospitalAPI } from '../../api/index.js';
import { useAuthStore } from '../../store/index.js';

const MOCK_WEEKLY = [
  { day: 'Mon', admissions: 5, discharges: 3 }, { day: 'Tue', admissions: 8, discharges: 6 },
  { day: 'Wed', admissions: 6, discharges: 7 }, { day: 'Thu', admissions: 9, discharges: 5 },
  { day: 'Fri', admissions: 11, discharges: 8 }, { day: 'Sat', admissions: 7, discharges: 9 }, { day: 'Sun', admissions: 4, discharges: 6 },
];
const MOCK_REVIEWS = [
  { patient: 'Priya Nair', rating: 5, comment: 'Excellent staff and facilities.', date: '2025-02-20' },
  { patient: 'Rahul Verma', rating: 4, comment: 'Good overall experience.', date: '2025-02-18' },
  { patient: 'Kavya Reddy', rating: 5, comment: 'Very professional doctors.', date: '2025-02-15' },
];

const Tip = ({ active, payload, label }) => active && payload?.length ? (
  <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 8, padding: '10px 14px', fontSize: 13 }}>
    <p style={{ color: 'var(--text2)', marginBottom: 4 }}>{label}</p>
    {payload.map(p => <p key={p.name} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value}</p>)}
  </div>
) : null;

export default function HospitalDashboard() {
  const user = useAuthStore(s => s.user);
  const [weeklyData] = useState(MOCK_WEEKLY);
  const [reviews] = useState(MOCK_REVIEWS);
  const [stats] = useState({ doctors: 42, patients: 318, beds: 120, availableBeds: 34, rating: 4.6 });

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">{user?.name || 'Hospital'} Overview</h1><p className="page-subtitle">Hospital management dashboard</p></div>
      </div>
      <div className="grid-4 mb-6">
        {[
          { label: 'Total Doctors', value: stats.doctors, icon: Users, color: 'accent' },
          { label: 'Active Patients', value: stats.patients, icon: Users, color: 'green' },
          { label: 'Available Beds', value: `${stats.availableBeds}/${stats.beds}`, icon: BedDouble, color: 'warn' },
          { label: 'Avg Rating', value: `${stats.rating}★`, icon: Star, color: 'purple' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: typeof s.value === 'string' && s.value.length > 4 ? 22 : 32 }}>{s.value}</div>
            <div className="stat-icon" style={{ background: `var(--${s.color === 'green' ? 'accent3' : s.color}-dim)` }}><s.icon size={18} color={`var(--${s.color === 'green' ? 'accent3' : s.color})`} /></div>
          </div>
        ))}
      </div>

      <div className="grid-2 mb-6">
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} barSize={14} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<Tip />} />
              <Bar dataKey="admissions" fill="var(--accent)" radius={[4,4,0,0]} name="Admissions" />
              <Bar dataKey="discharges" fill="var(--accent3)" radius={[4,4,0,0]} name="Discharges" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Recent Reviews</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {reviews.map((r, i) => (
              <div key={i} style={{ padding: '12px 14px', background: 'var(--bg3)', borderRadius: 8, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontWeight: 500, color: 'var(--text)' }}>{r.patient}</span>
                  <span style={{ color: 'var(--warn)' }}>{'★'.repeat(r.rating)}</span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
