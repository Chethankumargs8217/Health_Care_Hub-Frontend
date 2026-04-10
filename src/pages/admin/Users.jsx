import React, { useEffect, useState } from 'react';
import { Users, Search, RefreshCw } from 'lucide-react';
import { adminAPI } from '../../api/index.js';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, name: 'Arjun Sharma', email: 'arjun@example.com', role: 'DOCTOR', createdAt: '2025-01-15', status: 'Active' },
  { id: 2, name: 'Priya Nair', email: 'priya@example.com', role: 'PATIENT', createdAt: '2025-02-03', status: 'Active' },
  { id: 3, name: 'Apollo Hospitals', email: 'admin@apollo.com', role: 'HOSPITAL', createdAt: '2024-12-01', status: 'Active' },
  { id: 4, name: 'Rahul Verma', email: 'rahul@example.com', role: 'PATIENT', createdAt: '2025-02-20', status: 'Inactive' },
  { id: 5, name: 'Dr. Sneha Patel', email: 'sneha@example.com', role: 'DOCTOR', createdAt: '2025-01-28', status: 'Active' },
];

const ROLE_BADGE = { DOCTOR: 'badge-blue', PATIENT: 'badge-purple', HOSPITAL: 'badge-warn', ADMIN: 'badge-red' };

export default function AdminUsers() {
  const [users, setUsers] = useState(MOCK);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminAPI.getUsers();
      if (res.data?.length) setUsers(res.data);
    } catch (_) {}
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">User Management</h1><p className="page-subtitle">{users.length} total users across all roles</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="search-bar"><Search size={15} /><input className="form-input" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} style={{ height: 36, paddingLeft: 36, width: 220 }} /></div>
          <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={14} className={loading ? 'spin' : ''} />Refresh</button>
        </div>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="avatar" style={{ fontSize: 11 }}>{u.name?.slice(0,2).toUpperCase()}</div>
                    <span style={{ fontWeight: 500, color: 'var(--text)' }}>{u.name}</span>
                  </td>
                  <td className="font-mono" style={{ fontSize: 13 }}>{u.email}</td>
                  <td><span className={`badge ${ROLE_BADGE[u.role] || 'badge-gray'}`}>{u.role}</span></td>
                  <td>{u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                  <td><span className={`badge badge-${u.status === 'Active' ? 'green' : 'gray'}`}>{u.status || 'Active'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && <div className="empty-state"><Users size={36} /><h3>No users found</h3><p>Try adjusting your search</p></div>}
        </div>
      </div>
    </div>
  );
}
