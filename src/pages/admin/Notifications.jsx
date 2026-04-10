import React, { useEffect, useState } from 'react';
import { Bell, Plus, Send, RefreshCw } from 'lucide-react';
import { adminAPI } from '../../api/index.js';
import Modal from '../../components/UI/Modal.jsx';
import toast from 'react-hot-toast';

const MOCK = [
  { id: 1, title: 'System Maintenance', message: 'Scheduled maintenance on March 1st from 2-4 AM', type: 'SYSTEM', sentTo: 'All Users', sentAt: '2025-02-20T10:00:00', read: true },
  { id: 2, title: 'New Doctor Registration', message: 'Dr. Ravi Kumar has registered and awaiting approval.', type: 'APPROVAL', sentTo: 'Admin', sentAt: '2025-02-22T14:30:00', read: false },
  { id: 3, title: 'Subscription Expiring', message: 'Apollo Hospitals subscription expires in 15 days.', type: 'BILLING', sentTo: 'Hospital', sentAt: '2025-02-21T09:00:00', read: false },
  { id: 4, title: 'Monthly Report Ready', message: 'February 2025 analytics report is now available.', type: 'REPORT', sentTo: 'Admin', sentAt: '2025-02-19T08:00:00', read: true },
];
const TYPE_COLORS = { SYSTEM: 'badge-blue', APPROVAL: 'badge-warn', BILLING: 'badge-red', REPORT: 'badge-green', GENERAL: 'badge-gray' };

export default function AdminNotifications() {
  const [notifs, setNotifs] = useState(MOCK);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', type: 'GENERAL', sentTo: 'All Users' });

  const load = async () => {
    setLoading(true);
    try { const r = await adminAPI.getNotifications(); if (r.data?.length) setNotifs(r.data); } catch(_) {}
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const send = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.sendNotification(form);
      setNotifs(n => [{ ...form, id: Date.now(), sentAt: new Date().toISOString(), read: false }, ...n]);
      setShowModal(false); setForm({ title: '', message: '', type: 'GENERAL', sentTo: 'All Users' });
      toast.success('Notification sent');
    } catch(_) { toast.error('Failed to send'); }
  };

  const unread = notifs.filter(n => !n.read).length;

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Notifications</h1><p className="page-subtitle">{unread} unread notifications</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost btn-sm" onClick={load}><RefreshCw size={14} className={loading ? 'spin' : ''} /></button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} />Send Notification</button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {notifs.map(n => (
          <div key={n.id} className="card card-sm" style={{ borderLeft: `3px solid ${n.read ? 'var(--border)' : 'var(--accent)'}`, opacity: n.read ? 0.7 : 1 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ display: 'flex', gap: 14, flex: 1 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: n.read ? 'var(--surface2)' : 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                  <Bell size={16} color={n.read ? 'var(--text3)' : 'var(--accent)'} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, color: 'var(--text)', fontSize: 15 }}>{n.title}</span>
                    <span className={`badge ${TYPE_COLORS[n.type] || 'badge-gray'}`}>{n.type}</span>
                    {!n.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />}
                  </div>
                  <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.5, marginBottom: 8 }}>{n.message}</p>
                  <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text3)' }}>
                    <span>To: {n.sentTo}</span>
                    <span>{new Date(n.sentAt).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
              {!n.read && <button className="btn btn-ghost btn-sm" onClick={() => setNotifs(prev => prev.map(x => x.id === n.id ? {...x, read: true} : x))}>Mark read</button>}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Send Notification" onClose={() => setShowModal(false)}>
          <form onSubmit={send} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group"><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={e => setForm(p=>({...p, title: e.target.value}))} placeholder="Notification title" required /></div>
            <div className="form-group"><label className="form-label">Message</label><textarea className="form-input" value={form.message} onChange={e => setForm(p=>({...p, message: e.target.value}))} placeholder="Message body..." rows={4} style={{ resize: 'vertical' }} required /></div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Type</label>
                <select className="form-input" value={form.type} onChange={e => setForm(p=>({...p, type: e.target.value}))}>
                  <option>GENERAL</option><option>SYSTEM</option><option>BILLING</option><option>APPROVAL</option><option>REPORT</option>
                </select>
              </div>
              <div className="form-group"><label className="form-label">Send To</label>
                <select className="form-input" value={form.sentTo} onChange={e => setForm(p=>({...p, sentTo: e.target.value}))}>
                  <option>All Users</option><option>Doctors</option><option>Patients</option><option>Hospitals</option><option>Admin</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary"><Send size={14} />Send</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
