import React, { useState } from 'react';
import { Stethoscope, Plus, Search } from 'lucide-react';
import Modal from '../../components/UI/Modal.jsx';
import { doctorAPI } from '../../api/index.js';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, name: 'Dr. Arjun Sharma', specialization: 'Cardiology', experience: 8, rating: 4.8, status: 'ACTIVE', patientsToday: 6 },
  { id: 2, name: 'Dr. Sneha Patel', specialization: 'Neurology', experience: 12, rating: 4.9, status: 'ACTIVE', patientsToday: 4 },
  { id: 3, name: 'Dr. Ravi Kumar', specialization: 'Orthopedics', experience: 5, rating: 4.5, status: 'INACTIVE', patientsToday: 0 },
];

export default function HospitalDoctors() {
  const [doctors, setDoctors] = useState(MOCK);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ doctorId: '', hospitalId: '' });

  const addDoctor = async (e) => {
    e.preventDefault();
    try {
      await doctorAPI.addDoctor(form);
      toast.success('Doctor added to hospital');
      setShowModal(false);
    } catch(_) { toast.error('Failed'); }
  };

  const filtered = doctors.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Hospital Doctors</h1><p className="page-subtitle">{doctors.length} doctors on staff</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="search-bar"><Search size={15} /><input className="form-input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." style={{ height: 36, paddingLeft: 36, width: 200 }} /></div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} />Add Doctor</button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {filtered.map(d => (
          <div key={d.id} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div className="avatar" style={{ width: 48, height: 48, fontSize: 16, background: 'var(--accent3-dim)', color: 'var(--accent3)', borderColor: 'var(--accent3)' }}>{d.name.replace('Dr. ', '').slice(0,2).toUpperCase()}</div>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: 15 }}>{d.name}</div>
                <div style={{ fontSize: 12, color: 'var(--accent)', marginTop: 2 }}>{d.specialization}</div>
              </div>
              <span className={`badge badge-${d.status === 'ACTIVE' ? 'green' : 'gray'}`} style={{ marginLeft: 'auto' }}>{d.status}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 14 }}>
              {[
                { label: 'Experience', val: `${d.experience}y` },
                { label: 'Rating', val: `★ ${d.rating}` },
                { label: 'Today', val: d.patientsToday },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center', padding: '8px 4px', background: 'var(--bg3)', borderRadius: 6 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>{s.val}</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <Modal title="Add Doctor to Hospital" onClose={() => setShowModal(false)}>
          <form onSubmit={addDoctor} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group"><label className="form-label">Doctor ID</label><input className="form-input" value={form.doctorId} onChange={e => setForm(p=>({...p, doctorId: e.target.value}))} required /></div>
            <div className="form-group"><label className="form-label">Hospital ID</label><input className="form-input" value={form.hospitalId} onChange={e => setForm(p=>({...p, hospitalId: e.target.value}))} required /></div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Add Doctor</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
