import React, { useEffect, useState } from 'react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Building2, Stethoscope, UserRound, DollarSign, Activity } from 'lucide-react';
import { dashboardAPI, financeAPI } from '../../api/index.js';

const MOCK_SUMMARY = { totalHospitals: 24, totalDoctors: 186, totalPatients: 1423, totalRevenue: 284500 };
const MOCK_ADMISSIONS = [
  { day: 'Mon', admissions: 12, discharges: 8 }, { day: 'Tue', admissions: 19, discharges: 14 },
  { day: 'Wed', admissions: 15, discharges: 11 }, { day: 'Thu', admissions: 22, discharges: 18 },
  { day: 'Fri', admissions: 28, discharges: 20 }, { day: 'Sat', admissions: 18, discharges: 16 },
  { day: 'Sun', admissions: 10, discharges: 9 },
];
const MOCK_SPECS = [
  { name: 'Cardiology', value: 28, fill: '#00d4ff' }, { name: 'Orthopedics', value: 22, fill: '#00ff88' },
  { name: 'Neurology', value: 18, fill: '#9b7fe8' }, { name: 'Pediatrics', value: 15, fill: '#ff8c42' },
  { name: 'Oncology', value: 10, fill: '#ff4d6a' }, { name: 'Others', value: 7, fill: '#4d6d94' },
];
const MOCK_REVENUE = [
  { month: 'Jul', revenue: 42000 }, { month: 'Aug', revenue: 51000 }, { month: 'Sep', revenue: 47000 },
  { month: 'Oct', revenue: 63000 }, { month: 'Nov', revenue: 58000 }, { month: 'Dec', revenue: 71000 },
  { month: 'Jan', revenue: 68000 }, { month: 'Feb', revenue: 75000 },
];
const MOCK_HOSPITALS = [
  { name: 'Apollo Hospitals', city: 'Bangalore', doctors: 42, patients: 318, status: 'Active' },
  { name: 'Manipal Hospital', city: 'Mysore', doctors: 35, patients: 287, status: 'Active' },
  { name: 'Narayana Health', city: 'Bangalore', doctors: 28, patients: 201, status: 'Active' },
  { name: 'Columbia Asia', city: 'Hubli', doctors: 19, patients: 143, status: 'Pending' },
  { name: 'Fortis Hospital', city: 'Mangalore', doctors: 22, patients: 165, status: 'Active' },
];

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 8, padding: '10px 14px', fontSize: 13 }}>
      <p style={{ color: 'var(--text2)', marginBottom: 6 }}>{label}</p>
      {payload.map((p) => <p key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value > 1000 ? `₹${p.value.toLocaleString()}` : p.value}</p>)}
    </div>
  );
};

export default function AdminDashboard() {
  const [summary, setSummary] = useState(MOCK_SUMMARY);
  const [admissions, setAdmissions] = useState(MOCK_ADMISSIONS);
  const [specs, setSpecs] = useState(MOCK_SPECS);
  const [revenue, setRevenue] = useState(MOCK_REVENUE);
  const [hospitals] = useState(MOCK_HOSPITALS);

  useEffect(() => {
    Promise.allSettled([
      dashboardAPI.getSummary(),
      dashboardAPI.getAdmissionsDischarges(),
      dashboardAPI.getSpecializations(),
      financeAPI.getMonthly(),
    ]).then(([s, a, sp, r]) => {
      if (s.status === 'fulfilled') setSummary(s.value.data);
      if (a.status === 'fulfilled') setAdmissions(a.value.data);
      if (sp.status === 'fulfilled') setSpecs(sp.value.data);
      if (r.status === 'fulfilled') setRevenue(r.value.data);
    });
  }, []);

  const stats = [
    { label: 'Total Hospitals', value: summary.totalHospitals ?? 24, icon: Building2, color: 'accent', iconColor: 'var(--accent)', bg: 'var(--accent-dim)', change: '+3 this month' },
    { label: 'Active Doctors', value: summary.totalDoctors ?? 186, icon: Stethoscope, color: 'green', iconColor: 'var(--accent3)', bg: 'var(--accent3-dim)', change: '+12 this week' },
    { label: 'Total Patients', value: summary.totalPatients ?? 1423, icon: UserRound, color: 'purple', iconColor: 'var(--purple)', bg: 'var(--purple-dim)', change: '+58 today' },
    { label: 'Monthly Revenue', value: `₹${((summary.totalRevenue ?? 284500) / 1000).toFixed(0)}K`, icon: DollarSign, color: 'warn', iconColor: 'var(--warn)', bg: 'var(--warn-dim)', change: '+18% vs last month' },
  ];

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Overview Dashboard</h1><p className="page-subtitle">Real-time analytics across all hospitals</p></div>
        <button className="btn btn-ghost btn-sm"><Activity size={14} />Refresh</button>
      </div>

      <div className="grid-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-sub" style={{ color: 'var(--accent3)' }}>↑ {s.change}</div>
            <div className="stat-icon" style={{ background: s.bg }}><s.icon size={18} color={s.iconColor} /></div>
          </div>
        ))}
      </div>

      <div className="grid-2 mb-6">
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 20, fontSize: 16 }}>Admissions vs Discharges</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={admissions} barSize={14} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<Tip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text2)' }} />
              <Bar dataKey="admissions" fill="var(--accent)" radius={[4,4,0,0]} name="Admissions" />
              <Bar dataKey="discharges" fill="var(--accent3)" radius={[4,4,0,0]} name="Discharges" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 20, fontSize: 16 }}>Specialization Distribution</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={specs} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {specs.map((e, i) => <Cell key={i} fill={e.fill || e.color} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [v + '%', n]} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {specs.map((s) => (
                <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: s.fill || s.color, flexShrink: 0 }} />
                  <span style={{ flex: 1, color: 'var(--text2)', fontSize: 12 }}>{s.name}</span>
                  <span style={{ color: 'var(--text)', fontWeight: 600, fontSize: 13 }}>{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 20, fontSize: 16 }}>Monthly Revenue Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={revenue}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}K`} />
            <Tooltip content={<Tip />} />
            <Area type="monotone" dataKey="revenue" stroke="var(--accent)" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>Hospital Overview</h3>
          <a href="/admin/hospitals" style={{ fontSize: 13, color: 'var(--accent)', textDecoration: 'none' }}>View all →</a>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Hospital</th><th>City</th><th>Doctors</th><th>Patients</th><th>Status</th></tr></thead>
            <tbody>
              {hospitals.map((h, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 500, color: 'var(--text)' }}>{h.name}</td>
                  <td>{h.city}</td><td>{h.doctors}</td><td>{h.patients}</td>
                  <td><span className={`badge badge-${h.status === 'Active' ? 'green' : 'warn'}`}>{h.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
