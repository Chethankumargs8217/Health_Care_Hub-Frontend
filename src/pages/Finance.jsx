import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, ComposedChart, Area
} from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, RefreshCw, Calendar } from 'lucide-react';
import { financeAPI } from '../api/index.js';
import toast from 'react-hot-toast';

const MOCK_MONTHLY = [
  { month: 'Jan', revenue: 180000, expenses: 120000, profit: 60000 },
  { month: 'Feb', revenue: 210000, expenses: 135000, profit: 75000 },
  { month: 'Mar', revenue: 195000, expenses: 128000, profit: 67000 },
  { month: 'Apr', revenue: 240000, expenses: 150000, profit: 90000 },
  { month: 'May', revenue: 220000, expenses: 142000, profit: 78000 },
  { month: 'Jun', revenue: 284500, expenses: 165000, profit: 119500 },
];

const MOCK_DAILY = [
  { day: 'Mon', revenue: 45000 }, { day: 'Tue', revenue: 52000 },
  { day: 'Wed', revenue: 38000 }, { day: 'Thu', revenue: 61000 },
  { day: 'Fri', revenue: 55000 }, { day: 'Sat', revenue: 72000 },
  { day: 'Sun', revenue: 29000 },
];

const MOCK_CATEGORIES = [
  { name: 'OPD Consultations', amount: 85000, pct: 30 },
  { name: 'Surgeries', amount: 120000, pct: 42 },
  { name: 'Lab Tests', amount: 35000, pct: 12 },
  { name: 'Pharmacy', amount: 28000, pct: 10 },
  { name: 'Room Charges', amount: 16500, pct: 6 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border2)', borderRadius: 10, padding: '10px 14px', fontSize: 13 }}>
      <p style={{ color: 'var(--text2)', marginBottom: 6, fontWeight: 600 }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <strong>₹{Number(p.value).toLocaleString()}</strong>
        </p>
      ))}
    </div>
  );
};

export default function FinancePage() {
  const [monthly, setMonthly] = useState(MOCK_MONTHLY);
  const [daily, setDaily] = useState(MOCK_DAILY);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('monthly');

  const load = async () => {
    setLoading(true);
    try {
      const [mRes, dRes] = await Promise.allSettled([
        financeAPI.getMonthly(),
        financeAPI.getDaily(),
      ]);
      if (mRes.status === 'fulfilled' && Array.isArray(mRes.value.data)) setMonthly(mRes.value.data);
      if (dRes.status === 'fulfilled' && Array.isArray(dRes.value.data)) setDaily(dRes.value.data);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const totalRevenue = monthly.reduce((a, m) => a + (m.revenue || 0), 0);
  const totalProfit = monthly.reduce((a, m) => a + (m.profit || 0), 0);
  const totalExpenses = monthly.reduce((a, m) => a + (m.expenses || 0), 0);
  const profitMargin = ((totalProfit / totalRevenue) * 100).toFixed(1);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Revenue & Finance</h1><p className="page-subtitle">Financial performance and analytics</p></div>
        <button className="btn btn-ghost" onClick={load} disabled={loading}><RefreshCw size={15} className={loading ? 'spin' : ''} /> Refresh</button>
      </div>

      {/* KPI Cards */}
      <div className="grid-4 mb-6">
        {[
          { label: 'Total Revenue (YTD)', value: `₹${(totalRevenue / 100000).toFixed(1)}L`, icon: DollarSign, color: 'accent', sub: '+18% vs last year' },
          { label: 'Net Profit', value: `₹${(totalProfit / 100000).toFixed(1)}L`, icon: TrendingUp, color: 'green', sub: `${profitMargin}% margin` },
          { label: 'Total Expenses', value: `₹${(totalExpenses / 100000).toFixed(1)}L`, icon: TrendingDown, color: 'danger', sub: 'Operational costs' },
          { label: 'Avg Monthly', value: `₹${((totalRevenue / monthly.length) / 1000).toFixed(0)}K`, icon: Calendar, color: 'warn', sub: 'Per month average' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-icon" style={{ background: `var(--${s.color === 'accent' ? 'accent' : s.color === 'green' ? 'accent3' : s.color}-dim)`.replace('accent3-dim', 'accent3-dim') }}>
              <s.icon size={18} color={`var(--${s.color === 'green' ? 'accent3' : s.color === 'accent' ? 'accent' : s.color})`} />
            </div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: 22 }}>{s.value}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Tab selector */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 16, background: 'var(--bg2)', padding: 4, borderRadius: 'var(--radius-sm)', width: 'fit-content', border: '1px solid var(--border)' }}>
        {['monthly', 'daily'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: '6px 20px', borderRadius: 6, border: 'none', cursor: 'pointer',
            background: activeTab === tab ? 'var(--accent)' : 'transparent',
            color: activeTab === tab ? '#000' : 'var(--text2)',
            fontWeight: activeTab === tab ? 600 : 400, fontSize: 13, textTransform: 'capitalize', transition: 'all 0.15s',
          }}>{tab}</button>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Main chart */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
            {activeTab === 'monthly' ? 'Monthly Revenue vs Expenses' : 'Daily Revenue This Week'}
          </h3>
          <p style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 20 }}>
            {activeTab === 'monthly' ? 'Last 6 months performance' : 'Day-by-day breakdown'}
          </p>
          <ResponsiveContainer width="100%" height={260}>
            {activeTab === 'monthly' ? (
              <ComposedChart data={monthly}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text3)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text2)' }} />
                <Area type="monotone" dataKey="revenue" fill="url(#revGrad)" stroke="var(--accent)" strokeWidth={2} name="Revenue" />
                <Bar dataKey="expenses" fill="var(--danger)" opacity={0.7} radius={[4, 4, 0, 0]} name="Expenses" barSize={14} />
                <Line type="monotone" dataKey="profit" stroke="var(--accent3)" strokeWidth={2.5} dot={false} name="Profit" />
              </ComposedChart>
            ) : (
              <BarChart data={daily} barSize={22}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text3)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" fill="var(--accent)" radius={[5, 5, 0, 0]} name="Revenue" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Revenue breakdown */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Revenue Breakdown</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {MOCK_CATEGORIES.map((c, i) => (
              <div key={c.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 13 }}>
                  <span style={{ color: 'var(--text2)' }}>{c.name}</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: 'var(--accent3)', fontWeight: 600 }}>₹{(c.amount / 1000).toFixed(0)}K</span>
                    <span style={{ color: 'var(--text3)' }}>{c.pct}%</span>
                  </div>
                </div>
                <div style={{ height: 5, background: 'var(--border)', borderRadius: 3 }}>
                  <div style={{
                    height: '100%',
                    width: `${c.pct}%`,
                    background: ['var(--accent)', 'var(--accent3)', 'var(--purple)', 'var(--warn)', 'var(--danger)'][i % 5],
                    borderRadius: 3, transition: 'width 0.5s ease',
                  }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24, padding: '14px', background: 'var(--bg2)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Total This Month</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, color: 'var(--accent3)' }}>₹2,84,500</div>
            <div style={{ fontSize: 12, color: 'var(--accent3)', marginTop: 3 }}>↑ 18.2% vs last month</div>
          </div>
        </div>
      </div>

      {/* Monthly table */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: '20px 24px 14px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>Monthly Summary</h3>
        </div>
        <div className="table-wrap" style={{ border: 'none', borderRadius: 0 }}>
          <table>
            <thead>
              <tr><th>Month</th><th>Revenue</th><th>Expenses</th><th>Net Profit</th><th>Margin</th><th>Trend</th></tr>
            </thead>
            <tbody>
              {monthly.map((m, i) => {
                const margin = ((m.profit / m.revenue) * 100).toFixed(1);
                const prev = monthly[i - 1];
                const trend = prev ? ((m.revenue - prev.revenue) / prev.revenue * 100).toFixed(1) : null;
                return (
                  <tr key={m.month}>
                    <td style={{ fontWeight: 600, color: 'var(--text)' }}>{m.month}</td>
                    <td style={{ color: 'var(--accent)', fontWeight: 600 }}>₹{m.revenue?.toLocaleString()}</td>
                    <td style={{ color: 'var(--danger)' }}>₹{m.expenses?.toLocaleString()}</td>
                    <td style={{ color: 'var(--accent3)', fontWeight: 700 }}>₹{m.profit?.toLocaleString()}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ flex: 1, height: 4, background: 'var(--border)', borderRadius: 2, maxWidth: 60 }}>
                          <div style={{ height: '100%', width: `${margin}%`, background: 'var(--accent3)', borderRadius: 2 }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{margin}%</span>
                      </div>
                    </td>
                    <td>
                      {trend !== null && (
                        <span style={{ color: Number(trend) >= 0 ? 'var(--accent3)' : 'var(--danger)', fontSize: 13, fontWeight: 600 }}>
                          {Number(trend) >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
