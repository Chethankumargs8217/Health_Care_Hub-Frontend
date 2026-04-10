import React, { useEffect, useState } from 'react';
import { BedDouble, Plus, Search, RefreshCw } from 'lucide-react';
import { adminAPI } from '../../api/index.js';
import Modal from '../../components/UI/Modal.jsx';
import toast from 'react-hot-toast';

const MOCK = [
  { roomNumber: '101', type: 'General', floor: 1, capacity: 4, hospital: 'Apollo Hospitals', status: 'AVAILABLE' },
  { roomNumber: '102', type: 'General', floor: 1, capacity: 4, hospital: 'Apollo Hospitals', status: 'OCCUPIED' },
  { roomNumber: '201', type: 'ICU', floor: 2, capacity: 1, hospital: 'Manipal Hospital', status: 'OCCUPIED' },
  { roomNumber: '202', type: 'Private', floor: 2, capacity: 1, hospital: 'Manipal Hospital', status: 'AVAILABLE' },
  { roomNumber: '301', type: 'Semi-Private', floor: 3, capacity: 2, hospital: 'Narayana Health', status: 'MAINTENANCE' },
];

const STATUS_COLORS = { AVAILABLE: 'green', OCCUPIED: 'red', MAINTENANCE: 'warn' };
const TYPE_COLORS = { ICU: 'badge-red', Private: 'badge-purple', General: 'badge-gray', 'Semi-Private': 'badge-blue' };

export default function AdminRooms() {
  const [rooms, setRooms] = useState(MOCK);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ roomNumber: '', type: 'General', floor: '', capacity: '', hospitalId: '' });

  const load = async () => {
    setLoading(true);
    try { const r = await adminAPI.getRooms(); if (r.data?.length) setRooms(r.data); } catch(_) {}
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const createRoom = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.createRoom(form);
      setRooms(r => [...r, { ...form, status: 'AVAILABLE', hospital: 'New Hospital' }]);
      setShowModal(false);
      toast.success('Room created');
    } catch(_) { toast.error('Failed to create room'); }
  };

  const updateStatus = async (num, status) => {
    try {
      await adminAPI.updateRoomStatus(num, { status });
      setRooms(r => r.map(x => x.roomNumber === num ? {...x, status} : x));
      toast.success('Status updated');
    } catch(_) { toast.error('Failed'); }
  };

  const filtered = rooms.filter(r => r.roomNumber?.includes(search) || r.hospital?.toLowerCase().includes(search.toLowerCase()) || r.type?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Room Management</h1><p className="page-subtitle">{rooms.filter(r => r.status === 'AVAILABLE').length} of {rooms.length} rooms available</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="search-bar"><Search size={15} /><input className="form-input" placeholder="Search rooms..." value={search} onChange={e => setSearch(e.target.value)} style={{ height: 36, paddingLeft: 36, width: 200 }} /></div>
          <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={14} className={loading ? 'spin' : ''} /></button>
          <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}><Plus size={14} />Add Room</button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid-3 mb-6" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        {[
          { label: 'Available', count: rooms.filter(r => r.status === 'AVAILABLE').length, color: 'green' },
          { label: 'Occupied', count: rooms.filter(r => r.status === 'OCCUPIED').length, color: 'danger' },
          { label: 'Maintenance', count: rooms.filter(r => r.status === 'MAINTENANCE').length, color: 'warn' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-label">{s.label} Rooms</div>
            <div className="stat-value">{s.count}</div>
            <div className="stat-icon" style={{ background: `var(--${s.color === 'danger' ? 'danger' : s.color === 'warn' ? 'warn' : 'accent3'}-dim)` }}>
              <BedDouble size={18} color={`var(--${s.color === 'danger' ? 'danger' : s.color === 'warn' ? 'warn' : 'accent3'})`} />
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Room No.</th><th>Type</th><th>Floor</th><th>Capacity</th><th>Hospital</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.roomNumber}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--accent)' }}>{r.roomNumber}</td>
                  <td><span className={`badge ${TYPE_COLORS[r.type] || 'badge-gray'}`}>{r.type}</span></td>
                  <td>Floor {r.floor}</td>
                  <td>{r.capacity} bed{r.capacity > 1 ? 's' : ''}</td>
                  <td style={{ fontSize: 13 }}>{r.hospital}</td>
                  <td>
                    <select value={r.status} onChange={e => updateStatus(r.roomNumber, e.target.value)} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 6, padding: '3px 8px', fontSize: 12, color: r.status === 'AVAILABLE' ? 'var(--accent3)' : r.status === 'OCCUPIED' ? 'var(--danger)' : 'var(--warn)', cursor: 'pointer' }}>
                      <option value="AVAILABLE">AVAILABLE</option>
                      <option value="OCCUPIED">OCCUPIED</option>
                      <option value="MAINTENANCE">MAINTENANCE</option>
                    </select>
                  </td>
                  <td><button className="btn btn-danger btn-sm" onClick={() => { adminAPI.deleteRoom(r.roomNumber).catch(()=>{}); setRooms(rooms.filter(x => x.roomNumber !== r.roomNumber)); toast.success('Deleted'); }}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title="Create New Room" onClose={() => setShowModal(false)}>
          <form onSubmit={createRoom} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Room Number</label><input className="form-input" value={form.roomNumber} onChange={e => setForm(p=>({...p, roomNumber: e.target.value}))} placeholder="101" required /></div>
              <div className="form-group"><label className="form-label">Type</label>
                <select className="form-input" value={form.type} onChange={e => setForm(p=>({...p, type: e.target.value}))}>
                  <option>General</option><option>ICU</option><option>Private</option><option>Semi-Private</option>
                </select>
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Floor</label><input className="form-input" type="number" value={form.floor} onChange={e => setForm(p=>({...p, floor: e.target.value}))} placeholder="1" required /></div>
              <div className="form-group"><label className="form-label">Capacity</label><input className="form-input" type="number" value={form.capacity} onChange={e => setForm(p=>({...p, capacity: e.target.value}))} placeholder="2" required /></div>
            </div>
            <div className="form-group"><label className="form-label">Hospital ID</label><input className="form-input" value={form.hospitalId} onChange={e => setForm(p=>({...p, hospitalId: e.target.value}))} placeholder="Hospital ID" required /></div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
              <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Create Room</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
