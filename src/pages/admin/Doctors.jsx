import React, { useEffect, useState } from 'react';
import { Stethoscope, Search, CheckCircle, XCircle, Trash2, RefreshCw } from 'lucide-react';
import { adminAPI } from '../../api/index.js';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, name: 'Dr. Arjun Sharma', email: 'arjun@example.com', specialization: 'Cardiology', hospital: 'Apollo Hospitals', experience: 8, status: 'APPROVED', rating: 4.8 },
  { id: 2, name: 'Dr. Sneha Patel', email: 'sneha@example.com', specialization: 'Neurology', hospital: 'Manipal Hospital', experience: 12, status: 'APPROVED', rating: 4.9 },
  { id: 3, name: 'Dr. Ravi Kumar', email: 'ravi@example.com', specialization: 'Orthopedics', hospital: 'Narayana Health', experience: 5, status: 'PENDING', rating: null },
  { id: 4, name: 'Dr. Anita Desai', email: 'anita@example.com', specialization: 'Pediatrics', hospital: 'Apollo Hospitals', experience: 9, status: 'APPROVED', rating: 4.7 },
  { id: 5, name: 'Dr. Mohan Rao', email: 'mohan@example.com', specialization: 'Oncology', hospital: 'Fortis Hospital', experience: 15, status: 'PENDING', rating: null },
];

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState(MOCK);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    // No direct "get all doctors" in admin API; use hospital doctors or mock
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const approve = async (id) => {
    try { await adminAPI.approveDoctor(id); setDoctors(d => d.map(x => x.id === id ? {...x, status: 'APPROVED'} : x)); toast.success('Doctor approved'); } catch(_) { toast.error('API error - updated locally'); setDoctors(d => d.map(x => x.id === id ? {...x, status: 'APPROVED'} : x)); }
  };
  const reject = async (id) => {
    try { await adminAPI.rejectDoctor(id); setDoctors(d => d.map(x => x.id === id ? {...x, status: 'REJECTED'} : x)); toast.success('Doctor rejected'); } catch(_) { setDoctors(d => d.map(x => x.id === id ? {...x, status: 'REJECTED'} : x)); }
  };
  const remove = async (id) => {
    if (!confirm('Remove this doctor?')) return;
    try { await adminAPI.deleteDoctor(id); setDoctors(d => d.filter(x => x.id !== id)); toast.success('Deleted'); } catch(_) { toast.error('Failed'); }
  };

  const filtered = doctors.filter(d => d.name?.toLowerCase().includes(search.toLowerCase()) || d.specialization?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Doctor Management</h1><p className="page-subtitle">{doctors.length} registered doctors</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="search-bar"><Search size={15} /><input className="form-input" placeholder="Search doctors..." value={search} onChange={e => setSearch(e.target.value)} style={{ height: 36, paddingLeft: 36, width: 220 }} /></div>
          <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={14} className={loading ? 'spin' : ''} /></button>
        </div>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Doctor</th><th>Specialization</th><th>Hospital</th><th>Experience</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(d => (
                <tr key={d.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar" style={{ background: 'var(--accent3-dim)', color: 'var(--accent3)', borderColor: 'var(--accent3)', fontSize: 11 }}>{d.name?.replace('Dr. ', '').slice(0,2).toUpperCase()}</div>
                      <div><div style={{ fontWeight: 500, color: 'var(--text)' }}>{d.name}</div><div style={{ fontSize: 12, color: 'var(--text3)' }}>{d.email}</div></div>
                    </div>
                  </td>
                  <td><span className="badge badge-blue">{d.specialization}</span></td>
                  <td style={{ fontSize: 13 }}>{d.hospital}</td>
                  <td>{d.experience} yrs</td>
                  <td>{d.rating ? <span style={{ color: 'var(--warn)', fontWeight: 600 }}>★ {d.rating}</span> : '—'}</td>
                  <td><span className={`badge badge-${d.status === 'APPROVED' ? 'green' : d.status === 'REJECTED' ? 'red' : 'warn'}`}>{d.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {d.status === 'PENDING' && <>
                        <button className="btn btn-success btn-sm" onClick={() => approve(d.id)}><CheckCircle size={13} /></button>
                        <button className="btn btn-danger btn-sm" onClick={() => reject(d.id)}><XCircle size={13} /></button>
                      </>}
                      <button className="btn btn-ghost btn-sm" onClick={() => remove(d.id)}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && <div className="empty-state"><Stethoscope size={36} /><h3>No doctors found</h3></div>}
        </div>
      </div>
    </div>
  );
}
