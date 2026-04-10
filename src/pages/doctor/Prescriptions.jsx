import React, { useState } from 'react';
import { FileText, Plus, Pill } from 'lucide-react';
import Modal from '../../components/UI/Modal.jsx';
import { doctorAPI } from '../../api/index.js';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, patient: 'Priya Nair', date: '2025-02-22', diagnosis: 'Hypertension', medicines: ['Amlodipine 5mg', 'Metoprolol 50mg'], followUp: '2025-03-22', notes: 'Monitor BP daily' },
  { id: 2, patient: 'Rahul Verma', date: '2025-02-20', diagnosis: 'Type 2 Diabetes', medicines: ['Metformin 500mg', 'Glimepiride 2mg'], followUp: '2025-03-20', notes: 'Low sugar diet' },
  { id: 3, patient: 'Kavya Reddy', date: '2025-02-18', diagnosis: 'Migraine', medicines: ['Sumatriptan 50mg', 'Propranolol 40mg'], followUp: '2025-04-18', notes: 'Avoid triggers' },
];

export default function DoctorPrescriptions() {
  const [prescriptions, setPrescriptions] = useState(MOCK);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ patientId: '', diagnosis: '', medicines: '', notes: '', followUp: '' });

  const add = async (e) => {
    e.preventDefault();
    try {
      await doctorAPI.addPrescription({ ...form, medicines: form.medicines.split(',').map(m => m.trim()) });
      setPrescriptions(p => [{ ...form, id: Date.now(), patient: 'Patient #' + form.patientId, date: new Date().toISOString().split('T')[0], medicines: form.medicines.split(',').map(m => m.trim()) }, ...p]);
      setShowModal(false); setForm({ patientId: '', diagnosis: '', medicines: '', notes: '', followUp: '' });
      toast.success('Prescription added');
    } catch(_) { toast.error('Failed'); }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Prescriptions</h1><p className="page-subtitle">{prescriptions.length} prescriptions issued</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} />New Prescription</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {prescriptions.map(p => (
          <div key={p.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <h3 style={{ fontWeight: 700, color: 'var(--text)', fontSize: 16 }}>{p.patient}</h3>
                <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 2 }}>{new Date(p.date).toLocaleDateString('en-IN')}</div>
              </div>
              <span className="badge badge-blue">{p.diagnosis}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              {p.medicines.map((m, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: 'var(--accent3-dim)', borderRadius: 20, border: '1px solid rgba(0,255,136,0.2)' }}>
                  <Pill size={12} color="var(--accent3)" />
                  <span style={{ fontSize: 12, color: 'var(--accent3)', fontWeight: 500 }}>{m}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 20, fontSize: 13, color: 'var(--text2)' }}>
              {p.notes && <span>📝 {p.notes}</span>}
              {p.followUp && <span>📅 Follow-up: {new Date(p.followUp).toLocaleDateString('en-IN')}</span>}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="New Prescription" onClose={() => setShowModal(false)}>
          <form onSubmit={add} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Patient ID</label><input className="form-input" value={form.patientId} onChange={e => setForm(p=>({...p, patientId: e.target.value}))} required /></div>
              <div className="form-group"><label className="form-label">Diagnosis</label><input className="form-input" value={form.diagnosis} onChange={e => setForm(p=>({...p, diagnosis: e.target.value}))} required /></div>
            </div>
            <div className="form-group"><label className="form-label">Medicines (comma separated)</label><input className="form-input" value={form.medicines} onChange={e => setForm(p=>({...p, medicines: e.target.value}))} placeholder="Amoxicillin 500mg, Paracetamol 500mg" required /></div>
            <div className="form-group"><label className="form-label">Notes</label><textarea className="form-input" value={form.notes} onChange={e => setForm(p=>({...p, notes: e.target.value}))} rows={2} style={{ resize: 'vertical' }} /></div>
            <div className="form-group"><label className="form-label">Follow-up Date</label><input className="form-input" type="date" value={form.followUp} onChange={e => setForm(p=>({...p, followUp: e.target.value}))} /></div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Prescription</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
