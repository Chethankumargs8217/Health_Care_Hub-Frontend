import React, { useEffect, useState } from 'react';
import { Building2, Plus, Search, CheckCircle, XCircle, Trash2, RefreshCw } from 'lucide-react';
import { adminAPI } from '../../api/index.js';
import Modal from '../../components/UI/Modal.jsx';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, name: 'Apollo Hospitals', email: 'admin@apollo.com', city: 'Bangalore', phone: '080-12345678', specialization: 'Multi-specialty', status: 'APPROVED', doctors: 42 },
  { id: 2, name: 'Manipal Hospital', email: 'info@manipal.com', city: 'Mysore', phone: '0821-9876543', specialization: 'Multi-specialty', status: 'APPROVED', doctors: 35 },
  { id: 3, name: 'Narayana Health', email: 'contact@narayana.com', city: 'Bangalore', phone: '080-87654321', specialization: 'Cardiology', status: 'APPROVED', doctors: 28 },
  { id: 4, name: 'Green Valley Clinic', email: 'gvc@example.com', city: 'Hubli', phone: '0836-112233', specialization: 'General', status: 'PENDING', doctors: 8 },
  { id: 5, name: 'Sunshine Hospital', email: 'sun@example.com', city: 'Belgaum', phone: '0831-445566', specialization: 'Pediatrics', status: 'PENDING', doctors: 5 },
];

export default function AdminHospitals() {
  const [hospitals, setHospitals] = useState(MOCK);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(null); // 'creds' | null
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    try { const r = await adminAPI.getHospitals(); if (r.data?.length) setHospitals(r.data); } catch(_) {}
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const approve = async (id) => {
    try { await adminAPI.approveHospital(id); setHospitals(h => h.map(x => x.id === id ? {...x, status: 'APPROVED'} : x)); toast.success('Hospital approved'); } catch(_) { toast.error('Failed'); }
  };
  const remove = async (id) => {
    if (!confirm('Delete this hospital?')) return;
    try { await adminAPI.deleteHospital(id); setHospitals(h => h.filter(x => x.id !== id)); toast.success('Deleted'); } catch(_) { toast.error('Failed'); }
  };

  const filtered = hospitals.filter(h => h.name?.toLowerCase().includes(search.toLowerCase()) || h.city?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Hospital Management</h1><p className="page-subtitle">{hospitals.length} registered hospitals</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="search-bar"><Search size={15} /><input className="form-input" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ height: 36, paddingLeft: 36, width: 200 }} /></div>
          <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={14} className={loading ? 'spin' : ''} /></button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Hospital</th><th>City</th><th>Specialization</th><th>Phone</th><th>Doctors</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(h => (
                <tr key={h.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Building2 size={15} color="var(--accent)" /></div>
                      <div><div style={{ fontWeight: 500, color: 'var(--text)' }}>{h.name}</div><div style={{ fontSize: 12, color: 'var(--text3)' }}>{h.email}</div></div>
                    </div>
                  </td>
                  <td>{h.city}</td>
                  <td>{h.specialization || '—'}</td>
                  <td className="font-mono" style={{ fontSize: 12 }}>{h.phone}</td>
                  <td>{h.doctors ?? '—'}</td>
                  <td><span className={`badge badge-${h.status === 'APPROVED' ? 'green' : h.status === 'PENDING' ? 'warn' : 'red'}`}>{h.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {h.status === 'PENDING' && <button className="btn btn-success btn-sm" onClick={() => approve(h.id)}><CheckCircle size={13} />Approve</button>}
                      <button className="btn btn-danger btn-sm" onClick={() => remove(h.id)}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && <div className="empty-state"><Building2 size={36} /><h3>No hospitals found</h3></div>}
        </div>
      </div>
    </div>
  );
}
