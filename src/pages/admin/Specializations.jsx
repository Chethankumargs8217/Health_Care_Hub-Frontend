import React, { useEffect, useState } from 'react';
import { Tags, Plus, Trash2 } from 'lucide-react';
import { adminAPI } from '../../api/index.js';
import Modal from '../../components/UI/Modal.jsx';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, name: 'Cardiology', description: 'Heart & cardiovascular system', doctors: 28 },
  { id: 2, name: 'Neurology', description: 'Brain & nervous system', doctors: 18 },
  { id: 3, name: 'Orthopedics', description: 'Bones & musculoskeletal system', doctors: 22 },
  { id: 4, name: 'Pediatrics', description: 'Children & adolescent medicine', doctors: 15 },
  { id: 5, name: 'Oncology', description: 'Cancer treatment & diagnosis', doctors: 10 },
  { id: 6, name: 'Dermatology', description: 'Skin, hair & nail conditions', doctors: 12 },
  { id: 7, name: 'Gastroenterology', description: 'Digestive system disorders', doctors: 9 },
  { id: 8, name: 'Ophthalmology', description: 'Eye care & vision', doctors: 11 },
];

const COLORS = ['var(--accent)', 'var(--accent3)', 'var(--warn)', 'var(--purple)', 'var(--danger)', '#f472b6', '#34d399', '#60a5fa'];

export default function AdminSpecializations() {
  const [specs, setSpecs] = useState(MOCK);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => {
    adminAPI.getSpecializations().then(r => { if (r.data?.length) setSpecs(r.data); }).catch(()=>{});
  }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      const r = await adminAPI.addSpecialization(form);
      setSpecs(s => [...s, r.data || { ...form, id: Date.now(), doctors: 0 }]);
      setShowModal(false); setForm({ name: '', description: '' });
      toast.success('Specialization added');
    } catch(_) { toast.error('Failed'); }
  };

  const remove = async (id) => {
    try { await adminAPI.deleteSpecialization(id); setSpecs(s => s.filter(x => x.id !== id)); toast.success('Deleted'); } catch(_) { toast.error('Failed'); }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Specializations</h1><p className="page-subtitle">{specs.length} medical specializations configured</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} />Add Specialization</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {specs.map((s, i) => (
          <div key={s.id} className="card" style={{ borderTop: `2px solid ${COLORS[i % COLORS.length]}`, position: 'relative' }}>
            <button className="btn btn-ghost btn-sm" style={{ position: 'absolute', top: 12, right: 12, padding: '4px' }} onClick={() => remove(s.id)}><Trash2 size={13} color="var(--text3)" /></button>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: `${COLORS[i % COLORS.length]}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              <Tags size={18} color={COLORS[i % COLORS.length]} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 6, color: 'var(--text)' }}>{s.name}</h3>
            <p style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 16, lineHeight: 1.5 }}>{s.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: COLORS[i % COLORS.length] }}>{s.doctors}</span>
              <span style={{ fontSize: 12, color: 'var(--text3)' }}>doctors</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Add Specialization" onClose={() => setShowModal(false)}>
          <form onSubmit={add} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group"><label className="form-label">Specialization Name</label><input className="form-input" value={form.name} onChange={e => setForm(p=>({...p, name: e.target.value}))} placeholder="e.g. Cardiology" required /></div>
            <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" value={form.description} onChange={e => setForm(p=>({...p, description: e.target.value}))} placeholder="Brief description..." rows={3} style={{ resize: 'vertical' }} /></div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Add</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
