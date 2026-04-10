import React, { useEffect, useState } from 'react';
import { Shield, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import { adminAPI, subscriptionAPI } from '../../api/index.js';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, hospital: 'Apollo Hospitals', plan: 'Enterprise', startDate: '2024-01-01', endDate: '2025-12-31', status: 'ACTIVE', amount: 120000 },
  { id: 2, hospital: 'Manipal Hospital', plan: 'Professional', startDate: '2024-06-01', endDate: '2025-05-31', status: 'ACTIVE', amount: 60000 },
  { id: 3, hospital: 'Green Valley Clinic', plan: 'Basic', startDate: '2024-12-01', endDate: '2025-03-01', status: 'EXPIRING_SOON', amount: 15000 },
  { id: 4, hospital: 'Sunshine Hospital', plan: 'Basic', startDate: '2024-11-01', endDate: '2025-02-01', status: 'SUSPENDED', amount: 15000 },
  { id: 5, hospital: 'Narayana Health', plan: 'Professional', startDate: '2024-04-01', endDate: '2025-03-31', status: 'EXPIRING_SOON', amount: 60000 },
];
const PLAN_COLORS = { Enterprise: 'badge-purple', Professional: 'badge-blue', Basic: 'badge-gray' };
const STATUS_COLORS = { ACTIVE: 'badge-green', EXPIRING_SOON: 'badge-warn', SUSPENDED: 'badge-red', EXPIRED: 'badge-red' };

export default function AdminSubscriptions() {
  const [subs, setSubs] = useState(MOCK);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try { const r = await subscriptionAPI.getAll(); if (r.data?.length) setSubs(r.data); } catch(_) {}
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const suspend = async (id) => {
    try { await adminAPI.suspendSubscription(id); setSubs(s => s.map(x => x.id === id ? {...x, status: 'SUSPENDED'} : x)); toast.success('Subscription suspended'); } catch(_) { toast.error('Failed'); }
  };
  const reactivate = async (id) => {
    try { await adminAPI.reactivateSubscription(id); setSubs(s => s.map(x => x.id === id ? {...x, status: 'ACTIVE'} : x)); toast.success('Reactivated'); } catch(_) { toast.error('Failed'); }
  };
  const sendReminder = async (id) => {
    try { await adminAPI.sendReminder(id); toast.success('Reminder sent'); } catch(_) { toast.error('Failed'); }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Subscriptions</h1><p className="page-subtitle">Hospital subscription management</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={14} className={loading ? 'spin' : ''} />Refresh</button>
        </div>
      </div>

      <div className="grid-4 mb-6">
        {[
          { label: 'Active', count: subs.filter(s => s.status === 'ACTIVE').length, color: 'green' },
          { label: 'Expiring Soon', count: subs.filter(s => s.status === 'EXPIRING_SOON').length, color: 'warn' },
          { label: 'Suspended', count: subs.filter(s => s.status === 'SUSPENDED').length, color: 'danger' },
          { label: 'Total Revenue', count: `₹${(subs.reduce((a, s) => a + (s.amount||0), 0)/1000).toFixed(0)}K`, color: 'accent' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: 24 }}>{s.count}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Hospital</th><th>Plan</th><th>Start</th><th>End</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {subs.map(s => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 500, color: 'var(--text)' }}>{s.hospital || s.hospitalName}</td>
                  <td><span className={`badge ${PLAN_COLORS[s.plan] || 'badge-gray'}`}>{s.plan}</span></td>
                  <td style={{ fontSize: 12 }}>{s.startDate ? new Date(s.startDate).toLocaleDateString('en-IN') : '—'}</td>
                  <td style={{ fontSize: 12 }}>{s.endDate ? new Date(s.endDate).toLocaleDateString('en-IN') : '—'}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent3)' }}>₹{(s.amount||0).toLocaleString()}</td>
                  <td><span className={`badge ${STATUS_COLORS[s.status] || 'badge-gray'}`}>{s.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {s.status === 'EXPIRING_SOON' && <button className="btn btn-ghost btn-sm" onClick={() => sendReminder(s.id)}><AlertCircle size={13} />Remind</button>}
                      {s.status === 'ACTIVE' && <button className="btn btn-danger btn-sm" onClick={() => suspend(s.id)}>Suspend</button>}
                      {s.status === 'SUSPENDED' && <button className="btn btn-success btn-sm" onClick={() => reactivate(s.id)}><CheckCircle size={13} />Reactivate</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
