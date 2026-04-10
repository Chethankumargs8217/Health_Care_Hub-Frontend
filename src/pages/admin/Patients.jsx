import React, { useEffect, useState } from 'react';
import { UserRound, Search, Trash2, RefreshCw, Eye } from 'lucide-react';
import { adminAPI } from '../../api/index.js';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, name: 'Priya Nair', email: 'priya@example.com', phone: '9876543210', age: 32, gender: 'Female', bloodGroup: 'O+', admissions: 2, lastVisit: '2025-02-15' },
  { id: 2, name: 'Rahul Verma', email: 'rahul@example.com', phone: '9123456789', age: 45, gender: 'Male', bloodGroup: 'B+', admissions: 1, lastVisit: '2025-01-28' },
  { id: 3, name: 'Kavya Reddy', email: 'kavya@example.com', phone: '9988776655', age: 28, gender: 'Female', bloodGroup: 'A-', admissions: 3, lastVisit: '2025-02-20' },
  { id: 4, name: 'Suresh Kumar', email: 'suresh@example.com', phone: '9876543211', age: 58, gender: 'Male', bloodGroup: 'AB+', admissions: 5, lastVisit: '2025-02-10' },
  { id: 5, name: 'Meera Iyer', email: 'meera@example.com', phone: '9000112233', age: 23, gender: 'Female', bloodGroup: 'O-', admissions: 1, lastVisit: '2025-02-22' },
];

export default function AdminPatients() {
  const [patients, setPatients] = useState(MOCK);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try { const r = await adminAPI.getPatients(); if (r.data?.length) setPatients(r.data); } catch(_) {}
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm('Delete this patient?')) return;
    try { await adminAPI.deletePatient(id); setPatients(p => p.filter(x => x.id !== id)); toast.success('Patient deleted'); } catch(_) { toast.error('Failed'); }
  };

  const filtered = patients.filter(p => p.name?.toLowerCase().includes(search.toLowerCase()) || p.email?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Patient Records</h1><p className="page-subtitle">{patients.length} registered patients</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="search-bar"><Search size={15} /><input className="form-input" placeholder="Search patients..." value={search} onChange={e => setSearch(e.target.value)} style={{ height: 36, paddingLeft: 36, width: 220 }} /></div>
          <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={14} className={loading ? 'spin' : ''} /></button>
        </div>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Age / Gender</th><th>Blood Group</th><th>Phone</th><th>Admissions</th><th>Last Visit</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar" style={{ background: 'var(--purple-dim)', color: 'var(--purple)', borderColor: 'var(--purple)', fontSize: 11 }}>{p.name?.slice(0,2).toUpperCase()}</div>
                      <div><div style={{ fontWeight: 500, color: 'var(--text)' }}>{p.name}</div><div style={{ fontSize: 12, color: 'var(--text3)' }}>{p.email}</div></div>
                    </div>
                  </td>
                  <td>{p.age} / {p.gender}</td>
                  <td><span className="badge badge-red">{p.bloodGroup}</span></td>
                  <td className="font-mono" style={{ fontSize: 12 }}>{p.phone}</td>
                  <td>{p.admissions}</td>
                  <td>{p.lastVisit ? new Date(p.lastVisit).toLocaleDateString('en-IN') : '—'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm"><Eye size={13} /></button>
                      <button className="btn btn-danger btn-sm" onClick={() => remove(p.id)}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && <div className="empty-state"><UserRound size={36} /><h3>No patients found</h3></div>}
        </div>
      </div>
    </div>
  );
}
