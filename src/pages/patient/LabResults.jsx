import React, { useState, useEffect } from 'react';
import { FlaskConical, Eye, Download, Search } from 'lucide-react';
import { patientAPI } from '../../api/index.js';
import { useAuthStore } from '../../store/index.js';
import Modal from '../../components/UI/Modal.jsx';
import toast from 'react-hot-toast';

const MOCK = [
  {
    id: 1, testName: 'Complete Blood Count (CBC)', date: '2025-04-02', lab: 'City Lab, City General', orderedBy: 'Dr. Arjun Sharma', status: 'Completed',
    results: [
      { parameter: 'Haemoglobin', value: '13.5', unit: 'g/dL', range: '12.0-17.0', status: 'Normal' },
      { parameter: 'WBC Count', value: '8.2', unit: 'x10³/µL', range: '4.5-11.0', status: 'Normal' },
      { parameter: 'Platelet Count', value: '320', unit: 'x10³/µL', range: '150-400', status: 'Normal' },
      { parameter: 'RBC Count', value: '4.8', unit: 'x10⁶/µL', range: '4.5-5.5', status: 'Normal' },
    ]
  },
  {
    id: 2, testName: 'Lipid Profile', date: '2025-03-20', lab: 'Apollo Labs, Apollo Medical', orderedBy: 'Dr. Priya Nair', status: 'Completed',
    results: [
      { parameter: 'Total Cholesterol', value: '215', unit: 'mg/dL', range: '<200', status: 'High' },
      { parameter: 'HDL Cholesterol', value: '52', unit: 'mg/dL', range: '>40', status: 'Normal' },
      { parameter: 'LDL Cholesterol', value: '140', unit: 'mg/dL', range: '<130', status: 'High' },
      { parameter: 'Triglycerides', value: '180', unit: 'mg/dL', range: '<150', status: 'High' },
    ]
  },
  {
    id: 3, testName: 'Blood Glucose (Fasting)', date: '2025-04-05', lab: 'Greenview Labs', orderedBy: 'Dr. Suresh Patel', status: 'Pending',
    results: []
  },
];

const RESULT_STATUS_COLOR = { Normal: 'var(--accent3)', High: 'var(--warn)', Low: 'var(--danger)', Critical: 'var(--danger)' };

export default function PatientLabResults() {
  const { user } = useAuthStore();
  const [results, setResults] = useState(MOCK);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await patientAPI.getLabResults(user?.id || 1);
        if (Array.isArray(res.data) && res.data.length) setResults(res.data);
      } catch {}
    };
    load();
  }, []);

  const filtered = results.filter(r =>
    r.testName?.toLowerCase().includes(search.toLowerCase()) ||
    r.orderedBy?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Lab Results</h1><p className="page-subtitle">{results.length} lab tests on record</p></div>
        <div className="search-bar">
          <Search size={15} />
          <input className="form-input" placeholder="Search tests..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 240 }} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {filtered.map(r => (
          <div key={r.id} className="card">
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: r.status === 'Completed' ? 'var(--accent-dim)' : 'var(--warn-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <FlaskConical size={22} color={r.status === 'Completed' ? 'var(--accent)' : 'var(--warn)'} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>{r.testName}</span>
                  <span className={`badge ${r.status === 'Completed' ? 'badge-green' : 'badge-warn'}`}>{r.status}</span>
                </div>
                <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--text2)', marginBottom: 10 }}>
                  <span>Ordered by <span style={{ color: 'var(--accent)' }}>{r.orderedBy}</span></span>
                  <span>{r.lab}</span>
                  <span>{r.date}</span>
                </div>
                {r.results.length > 0 && (
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {r.results.map(res => (
                      <div key={res.parameter} style={{ background: 'var(--bg2)', border: `1px solid ${res.status !== 'Normal' ? 'rgba(255,140,66,0.3)' : 'var(--border)'}`, borderRadius: 8, padding: '5px 10px', fontSize: 12 }}>
                        <span style={{ color: 'var(--text2)' }}>{res.parameter}: </span>
                        <span style={{ fontWeight: 700, color: RESULT_STATUS_COLOR[res.status] || 'var(--text)' }}>{res.value}</span>
                        <span style={{ color: 'var(--text3)' }}> {res.unit}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {r.status === 'Completed' && (
                  <button className="btn btn-icon btn-ghost" onClick={() => setSelected(r)} title="View Details"><Eye size={14} /></button>
                )}
                <button className="btn btn-icon btn-ghost" title="Download" onClick={() => toast.success('Download started')}><Download size={14} /></button>
              </div>
            </div>
          </div>
        ))}
        {!filtered.length && <div className="empty-state"><FlaskConical size={40} /><h3>No lab results found</h3></div>}
      </div>

      {selected && (
        <Modal title={selected.testName} onClose={() => setSelected(null)} size="lg">
          <div style={{ marginBottom: 16, fontSize: 13, color: 'var(--text2)' }}>
            <span>Ordered by <strong style={{ color: 'var(--accent)' }}>{selected.orderedBy}</strong> · {selected.lab} · {selected.date}</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Parameter</th><th>Value</th><th>Unit</th><th>Normal Range</th><th>Status</th></tr></thead>
              <tbody>
                {selected.results.map(r => (
                  <tr key={r.parameter}>
                    <td style={{ color: 'var(--text)', fontWeight: 500 }}>{r.parameter}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: RESULT_STATUS_COLOR[r.status] || 'var(--text)' }}>{r.value}</td>
                    <td className="text-dim" style={{ fontSize: 12 }}>{r.unit}</td>
                    <td className="font-mono" style={{ fontSize: 12, color: 'var(--text3)' }}>{r.range}</td>
                    <td>
                      <span className={`badge ${r.status === 'Normal' ? 'badge-green' : r.status === 'High' ? 'badge-warn' : 'badge-red'}`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-ghost" onClick={() => toast.success('Report downloaded')}><Download size={14} /> Download Report</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
