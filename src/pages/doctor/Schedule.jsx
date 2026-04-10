import React, { useState } from 'react';
import { Calendar, Plus, Clock } from 'lucide-react';
import Modal from '../../components/UI/Modal.jsx';
import { doctorAPI } from '../../api/index.js';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, date: '2025-02-24', startTime: '09:00', endTime: '13:00', hospital: 'Apollo Hospitals', maxPatients: 10, booked: 8, status: 'ACTIVE' },
  { id: 2, date: '2025-02-25', startTime: '14:00', endTime: '18:00', hospital: 'Apollo Hospitals', maxPatients: 8, booked: 3, status: 'ACTIVE' },
  { id: 3, date: '2025-02-26', startTime: '09:00', endTime: '12:00', hospital: 'Manipal Hospital', maxPatients: 6, booked: 6, status: 'FULL' },
];

export default function DoctorSchedule() {
  const [schedules, setSchedules] = useState(MOCK);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ date: '', startTime: '', endTime: '', hospitalId: '', maxPatients: 10 });

  const create = async (e) => {
    e.preventDefault();
    try {
      await doctorAPI.createSchedule('me', form);
      setSchedules(s => [...s, { ...form, id: Date.now(), booked: 0, status: 'ACTIVE', hospital: 'Selected Hospital' }]);
      setShowModal(false);
      toast.success('Schedule created');
    } catch(_) { toast.error('Failed'); }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">My Schedule</h1><p className="page-subtitle">Manage your availability and appointments</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} />Add Schedule</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {schedules.map(s => (
          <div key={s.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 20, borderLeft: `3px solid ${s.status === 'FULL' ? 'var(--danger)' : 'var(--accent)'}` }}>
            <div style={{ textAlign: 'center', minWidth: 70 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: 'var(--accent)', lineHeight: 1 }}>{new Date(s.date).getDate()}</div>
              <div style={{ fontSize: 12, color: 'var(--text3)', textTransform: 'uppercase' }}>{new Date(s.date).toLocaleString('en-IN', { month: 'short' })}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <Clock size={14} color="var(--text3)" />
                <span style={{ fontWeight: 600, color: 'var(--text)' }}>{s.startTime} – {s.endTime}</span>
                <span className={`badge badge-${s.status === 'FULL' ? 'red' : 'green'}`}>{s.status}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text2)' }}>{s.hospital}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: s.booked >= s.maxPatients ? 'var(--danger)' : 'var(--accent3)' }}>{s.booked}/{s.maxPatients}</div>
              <div style={{ fontSize: 11, color: 'var(--text3)' }}>booked</div>
            </div>
            <div>
              <div style={{ width: 70, height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(s.booked/s.maxPatients)*100}%`, background: s.booked >= s.maxPatients ? 'var(--danger)' : 'var(--accent)', borderRadius: 3 }} />
              </div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={async () => { await doctorAPI.updateScheduleStatus(s.id, { status: 'CANCELLED' }).catch(()=>{}); setSchedules(sc => sc.filter(x => x.id !== s.id)); toast.success('Cancelled'); }}>Cancel</button>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Create Schedule" onClose={() => setShowModal(false)}>
          <form onSubmit={create} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={form.date} onChange={e => setForm(p=>({...p, date: e.target.value}))} required /></div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Start Time</label><input className="form-input" type="time" value={form.startTime} onChange={e => setForm(p=>({...p, startTime: e.target.value}))} required /></div>
              <div className="form-group"><label className="form-label">End Time</label><input className="form-input" type="time" value={form.endTime} onChange={e => setForm(p=>({...p, endTime: e.target.value}))} required /></div>
            </div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Hospital ID</label><input className="form-input" value={form.hospitalId} onChange={e => setForm(p=>({...p, hospitalId: e.target.value}))} required /></div>
              <div className="form-group"><label className="form-label">Max Patients</label><input className="form-input" type="number" value={form.maxPatients} onChange={e => setForm(p=>({...p, maxPatients: e.target.value}))} /></div>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Create</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
