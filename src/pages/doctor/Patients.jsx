import React, { useState } from 'react';
import { Users, Search, ChevronDown } from 'lucide-react';
import { doctorAPI } from '../../api/index.js';

const MOCK = [
  { id: 1, name: 'Priya Nair', age: 32, diagnosis: 'Hypertension', lastVisit: '2025-02-22', nextVisit: '2025-03-22', status: 'Stable' },
  { id: 2, name: 'Rahul Verma', age: 45, diagnosis: 'Type 2 Diabetes', lastVisit: '2025-02-20', nextVisit: '2025-03-20', status: 'Monitoring' },
  { id: 3, name: 'Kavya Reddy', age: 28, diagnosis: 'Migraine', lastVisit: '2025-02-18', nextVisit: '2025-04-18', status: 'Stable' },
  { id: 4, name: 'Suresh Kumar', age: 58, diagnosis: 'Post-op Care', lastVisit: '2025-02-15', nextVisit: '2025-03-01', status: 'Critical' },
];
const STATUS_COLORS = { Stable: 'badge-green', Monitoring: 'badge-warn', Critical: 'badge-red' };

export default function DoctorPatients() {
  const [patients] = useState(MOCK);
  const [search, setSearch] = useState('');
  const filtered = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">My Patients</h1><p className="page-subtitle">{patients.length} active patients</p></div>
        <div className="search-bar"><Search size={15} /><input className="form-input" placeholder="Search patients..." value={search} onChange={e => setSearch(e.target.value)} style={{ height: 36, paddingLeft: 36, width: 220 }} /></div>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Age</th><th>Diagnosis</th><th>Last Visit</th><th>Next Visit</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar" style={{ background: 'var(--purple-dim)', color: 'var(--purple)', borderColor: 'var(--purple)', fontSize: 11 }}>{p.name.slice(0,2).toUpperCase()}</div>
                      <span style={{ fontWeight: 500, color: 'var(--text)' }}>{p.name}</span>
                    </div>
                  </td>
                  <td>{p.age}</td>
                  <td><span className="badge badge-blue">{p.diagnosis}</span></td>
                  <td style={{ fontSize: 13 }}>{new Date(p.lastVisit).toLocaleDateString('en-IN')}</td>
                  <td style={{ fontSize: 13 }}>{new Date(p.nextVisit).toLocaleDateString('en-IN')}</td>
                  <td><span className={`badge ${STATUS_COLORS[p.status]}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
