import React, { useState, useEffect } from 'react';
import { FileText, Eye, Search } from 'lucide-react';
import { patientAPI } from '../../api/index.js';
import { useAuthStore } from '../../store/index.js';
import Modal from '../../components/UI/Modal.jsx';

const MOCK = [
  { id: 1, doctor: 'Dr. Arjun Sharma', date: '2025-04-01', diagnosis: 'Hypertension', medicines: [{ name: 'Amlodipine 5mg', dosage: '1-0-1', duration: '30 days' }, { name: 'Atenolol 50mg', dosage: '1-0-0', duration: '30 days' }], notes: 'Avoid salt. Walk 30 mins daily.', followUp: '2025-05-01', status: 'Active' },
  { id: 2, doctor: 'Dr. Priya Nair', date: '2025-03-15', diagnosis: 'Migraine', medicines: [{ name: 'Sumatriptan 50mg', dosage: 'As needed', duration: '15 days' }, { name: 'Propranolol 40mg', dosage: '0-0-1', duration: '30 days' }], notes: 'Avoid bright lights. Sleep 8 hrs.', followUp: '2025-04-15', status: 'Completed' },
];

export default function PatientPrescriptions() {
  const { user } = useAuthStore();
  const [prescriptions, setPrescriptions] = useState(MOCK);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await patientAPI.getPrescription(user?.id || 1);
        if (Array.isArray(res.data) && res.data.length) setPrescriptions(res.data);
      } catch {}
    };
    load();
  }, []);

  const filtered = prescriptions.filter(p =>
    p.doctor?.toLowerCase().includes(search.toLowerCase()) ||
    p.diagnosis?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">My Prescriptions</h1><p className="page-subtitle">{prescriptions.length} prescriptions on record</p></div>
        <div className="search-bar">
          <Search size={15} />
          <input className="form-input" placeholder="Search prescriptions..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 240 }} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {filtered.map(p => (
          <div key={p.id} className="card">
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: p.status === 'Active' ? 'var(--accent3-dim)' : 'var(--bg3)', border: `1px solid ${p.status === 'Active' ? 'rgba(0,255,136,0.3)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <FileText size={22} color={p.status === 'Active' ? 'var(--accent3)' : 'var(--text3)'} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>{p.diagnosis}</span>
                  <span className={`badge ${p.status === 'Active' ? 'badge-green' : 'badge-gray'}`}>{p.status}</span>
                </div>
                <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--text2)', marginBottom: 12 }}>
                  <span>By <span style={{ color: 'var(--accent)' }}>{p.doctor}</span></span>
                  <span>Date: {p.date}</span>
                  <span>Follow-up: {p.followUp}</span>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {p.medicines.map(m => (
                    <div key={m.name} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: '5px 10px', fontSize: 12 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)' }}>{m.name}</span>
                      <span style={{ color: 'var(--text3)', marginLeft: 6 }}>{m.dosage} · {m.duration}</span>
                    </div>
                  ))}
                </div>
                {p.notes && (
                  <div style={{ marginTop: 10, fontSize: 13, color: 'var(--text3)', fontStyle: 'italic', padding: '6px 10px', background: 'var(--bg3)', borderRadius: 6, borderLeft: '2px solid var(--accent)' }}>
                    📝 {p.notes}
                  </div>
                )}
              </div>
              <button className="btn btn-icon btn-ghost" onClick={() => setSelected(p)}><Eye size={14} /></button>
            </div>
          </div>
        ))}
        {!filtered.length && <div className="empty-state"><FileText size={40} /><h3>No prescriptions found</h3></div>}
      </div>

      {selected && (
        <Modal title="Prescription Details" onClose={() => setSelected(null)} size="lg">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[['Doctor', selected.doctor], ['Date', selected.date], ['Diagnosis', selected.diagnosis], ['Follow-up', selected.followUp]].map(([k, v]) => (
                <div key={k} style={{ background: 'var(--bg2)', borderRadius: 8, padding: '10px 14px' }}>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 3 }}>{k}</div>
                  <div style={{ fontSize: 14, color: 'var(--text)', fontWeight: 600 }}>{v}</div>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text2)', marginBottom: 10 }}>MEDICINES</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {selected.medicines.map(m => (
                  <div key={m.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'var(--bg2)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)', fontWeight: 600 }}>{m.name}</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <span className="badge badge-blue">{m.dosage}</span>
                      <span className="badge badge-gray">{m.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {selected.notes && (
              <div style={{ padding: '12px 16px', background: 'var(--accent-dim)', borderRadius: 8, border: '1px solid rgba(0,212,255,0.2)', fontSize: 13, color: 'var(--text2)' }}>
                <strong style={{ color: 'var(--accent)' }}>Doctor's Notes:</strong> {selected.notes}
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
