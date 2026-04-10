import React, { useEffect, useState } from 'react';
import { CreditCard, RefreshCw, Search } from 'lucide-react';
import { adminAPI } from '../../api/index.js';

const MOCK = [
  { id: 1, patient: 'Priya Nair', hospital: 'Apollo Hospitals', amount: 4500, type: 'Consultation', date: '2025-02-22', status: 'PAID', method: 'UPI' },
  { id: 2, patient: 'Rahul Verma', hospital: 'Manipal Hospital', amount: 12000, type: 'Surgery', date: '2025-02-20', status: 'PAID', method: 'Card' },
  { id: 3, patient: 'Kavya Reddy', hospital: 'Narayana Health', amount: 2200, type: 'Lab Test', date: '2025-02-18', status: 'PAID', method: 'Cash' },
  { id: 4, patient: 'Suresh Kumar', hospital: 'Apollo Hospitals', amount: 85000, type: 'Admission', date: '2025-02-15', status: 'PENDING', method: 'Insurance' },
  { id: 5, patient: 'Meera Iyer', hospital: 'Fortis Hospital', amount: 3400, type: 'Consultation', date: '2025-02-14', status: 'PAID', method: 'UPI' },
  { id: 6, patient: 'Amit Joshi', hospital: 'Manipal Hospital', amount: 6800, type: 'Radiology', date: '2025-02-12', status: 'REFUNDED', method: 'Card' },
];

const STATUS_STYLES = { PAID: 'badge-green', PENDING: 'badge-warn', REFUNDED: 'badge-blue', FAILED: 'badge-red' };

export default function AdminPayments() {
  const [payments, setPayments] = useState(MOCK);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try { const r = await adminAPI.getPayments(); if (r.data?.length) setPayments(r.data); } catch(_) {}
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const totalPaid = payments.filter(p => p.status === 'PAID').reduce((a, p) => a + (p.amount||0), 0);
  const filtered = payments.filter(p => p.patient?.toLowerCase().includes(search.toLowerCase()) || p.hospital?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Payment History</h1><p className="page-subtitle">All transactions across hospitals</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="search-bar"><Search size={15} /><input className="form-input" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ height: 36, paddingLeft: 36, width: 200 }} /></div>
          <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={14} className={loading ? 'spin' : ''} /></button>
        </div>
      </div>

      <div className="grid-4 mb-6">
        {[
          { label: 'Total Collected', value: `₹${(totalPaid/1000).toFixed(0)}K`, color: 'green' },
          { label: 'Paid', value: payments.filter(p => p.status === 'PAID').length, color: 'accent' },
          { label: 'Pending', value: payments.filter(p => p.status === 'PENDING').length, color: 'warn' },
          { label: 'Refunded', value: payments.filter(p => p.status === 'REFUNDED').length, color: 'danger' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: 24 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Hospital</th><th>Type</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 500, color: 'var(--text)' }}>{p.patient || p.patientName}</td>
                  <td style={{ fontSize: 13 }}>{p.hospital || p.hospitalName}</td>
                  <td><span className="badge badge-gray">{p.type}</span></td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent3)', fontWeight: 600 }}>₹{(p.amount||0).toLocaleString()}</td>
                  <td style={{ fontSize: 12, color: 'var(--text2)' }}>{p.method}</td>
                  <td style={{ fontSize: 12 }}>{p.date ? new Date(p.date).toLocaleDateString('en-IN') : '—'}</td>
                  <td><span className={`badge ${STATUS_STYLES[p.status] || 'badge-gray'}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
