import React, { useState } from 'react';
import { BedDouble, Plus } from 'lucide-react';
import Modal from '../../components/UI/Modal.jsx';
import { hospitalAPI } from '../../api/index.js';
import toast from 'react-hot-toast';

const MOCK = [
  { roomNumber: '101', type: 'General', floor: 1, capacity: 4, occupied: 3, status: 'OCCUPIED' },
  { roomNumber: '102', type: 'General', floor: 1, capacity: 4, occupied: 0, status: 'AVAILABLE' },
  { roomNumber: '201', type: 'ICU', floor: 2, capacity: 1, occupied: 1, status: 'OCCUPIED' },
  { roomNumber: '202', type: 'Private', floor: 2, capacity: 1, occupied: 0, status: 'AVAILABLE' },
  { roomNumber: '301', type: 'Semi-Private', floor: 3, capacity: 2, occupied: 1, status: 'OCCUPIED' },
  { roomNumber: '302', type: 'ICU', floor: 3, capacity: 1, occupied: 0, status: 'MAINTENANCE' },
];
const TYPE_BG = { ICU: '#ff4d6a20', Private: '#9b7fe820', 'Semi-Private': '#00d4ff20', General: '#ffffff0a' };
const TYPE_COLOR = { ICU: 'var(--danger)', Private: 'var(--purple)', 'Semi-Private': 'var(--accent)', General: 'var(--text3)' };

export default function HospitalRooms() {
  const [rooms, setRooms] = useState(MOCK);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ roomNumber: '', type: 'General', floor: '', capacity: '' });

  const addRoom = async (e) => {
    e.preventDefault();
    try {
      await hospitalAPI.addRooms('me', [form]);
      setRooms(r => [...r, { ...form, occupied: 0, status: 'AVAILABLE' }]);
      setShowModal(false); toast.success('Room added');
    } catch(_) { toast.error('Failed'); }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Room Management</h1><p className="page-subtitle">{rooms.filter(r => r.status === 'AVAILABLE').length} of {rooms.length} rooms available</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} />Add Rooms</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
        {rooms.map(r => (
          <div key={r.roomNumber} className="card card-sm" style={{ borderTop: `2px solid ${r.status === 'AVAILABLE' ? 'var(--accent3)' : r.status === 'MAINTENANCE' ? 'var(--warn)' : 'var(--danger)'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 20, color: 'var(--text)' }}>#{r.roomNumber}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>Floor {r.floor}</div>
              </div>
              <span style={{ background: TYPE_BG[r.type], color: TYPE_COLOR[r.type], padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{r.type}</span>
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>
                <span>Occupancy</span><span style={{ color: 'var(--text)' }}>{r.occupied}/{r.capacity}</span>
              </div>
              <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: r.capacity > 0 ? `${(r.occupied/r.capacity)*100}%` : '0%', background: r.occupied >= r.capacity ? 'var(--danger)' : 'var(--accent3)', borderRadius: 2 }} />
              </div>
            </div>
            <span className={`badge badge-${r.status === 'AVAILABLE' ? 'green' : r.status === 'MAINTENANCE' ? 'warn' : 'red'}`}>{r.status}</span>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Add Room" onClose={() => setShowModal(false)}>
          <form onSubmit={addRoom} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Room Number</label><input className="form-input" value={form.roomNumber} onChange={e => setForm(p=>({...p, roomNumber: e.target.value}))} required /></div>
              <div className="form-group"><label className="form-label">Type</label>
                <select className="form-input" value={form.type} onChange={e => setForm(p=>({...p, type: e.target.value}))}>
                  <option>General</option><option>ICU</option><option>Private</option><option>Semi-Private</option>
                </select>
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Floor</label><input className="form-input" type="number" value={form.floor} onChange={e => setForm(p=>({...p, floor: e.target.value}))} required /></div>
              <div className="form-group"><label className="form-label">Capacity</label><input className="form-input" type="number" value={form.capacity} onChange={e => setForm(p=>({...p, capacity: e.target.value}))} required /></div>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Add Room</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
