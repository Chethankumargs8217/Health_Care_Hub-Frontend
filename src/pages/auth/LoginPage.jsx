import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, Eye, EyeOff, Stethoscope, Building2, UserRound, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '../../store/index.js';
import { patientAPI, doctorAPI, hospitalAPI } from '../../api/index.js';

const ROLES = [
  { id: 'ADMIN', label: 'Admin', icon: Shield, color: 'var(--accent)' },
  { id: 'DOCTOR', label: 'Doctor', icon: Stethoscope, color: 'var(--accent3)' },
  { id: 'HOSPITAL', label: 'Hospital', icon: Building2, color: 'var(--warn)' },
  { id: 'PATIENT', label: 'Patient', icon: UserRound, color: 'var(--purple)' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [role, setRole] = useState('ADMIN');
  const [email, setEmail] = useState('admin@healthcarehub.com');
  const [password, setPassword] = useState('admin123');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let res;
      const creds = { email, password };
      if (role === 'PATIENT') res = await patientAPI.login(creds);
      else if (role === 'DOCTOR') res = await doctorAPI.signIn(creds);
      else if (role === 'HOSPITAL') res = await hospitalAPI.login(creds);
      else {
        // Admin — use mock token for demo
        res = { data: { token: 'mock-admin-token', user: { name: 'Admin', email }, role: 'ADMIN' } };
      }

      const data = res.data;
      const token = data.token || data.jwt || data.accessToken || 'mock-token';
      const user = data.user || data.doctor || data.hospital || data.patient || { name: email.split('@')[0], email };
      login(user, token, role);
      toast.success(`Welcome back, ${user.name || email.split('@')[0]}!`);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please check your credentials.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg)' }}>
      {/* Left panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
        <div style={{ width: '100%', maxWidth: 440 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 48 }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Activity size={22} color="#000" strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--text)' }}>HealthCareHub</div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>Medical Management System</div>
            </div>
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 800, marginBottom: 8 }}>Sign In</h2>
          <p style={{ color: 'var(--text2)', fontSize: 15, marginBottom: 32 }}>Access your healthcare portal</p>

          {/* Role selector */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 28 }}>
            {ROLES.map(({ id, label, icon: Icon, color }) => (
              <button key={id} type="button" onClick={() => setRole(id)} style={{
                padding: '10px 6px', border: `1px solid ${role === id ? color : 'var(--border)'}`,
                borderRadius: 'var(--radius-sm)', background: role === id ? `${color}20` : 'var(--surface)',
                cursor: 'pointer', transition: 'all 0.15s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
              }}>
                <Icon size={17} color={role === id ? color : 'var(--text3)'} />
                <span style={{ fontSize: 11, fontWeight: 600, color: role === id ? color : 'var(--text3)' }}>{label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input className="form-input" type={showPwd ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required style={{ paddingRight: 42 }} />
                <button type="button" onClick={() => setShowPwd(!showPwd)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)' }}>
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ marginTop: 4 }}>
              {loading ? <span className="loader-ring" style={{ width: 18, height: 18, borderWidth: 2 }} /> : null}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--text3)', fontSize: 14 }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>Register here</Link>
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div style={{
        width: '44%', background: 'linear-gradient(135deg, var(--bg2) 0%, var(--bg3) 100%)',
        borderLeft: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 60, position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', border: '1px solid var(--border)', opacity: 0.5 }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 220, height: 220, borderRadius: '50%', border: '1px solid var(--border)', opacity: 0.3 }} />
        <div style={{ position: 'absolute', top: '40%', left: '30%', width: 160, height: 160, borderRadius: '50%', background: 'var(--accent)', opacity: 0.04 }} />

        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 42, fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
            <span style={{ color: 'var(--accent)' }}>107</span>
            <br />
            <span style={{ color: 'var(--text)' }}>API Endpoints</span>
          </div>
          <p style={{ color: 'var(--text2)', fontSize: 16, marginBottom: 40, lineHeight: 1.6 }}>
            Full-stack healthcare management with real-time data, patient records, scheduling, billing & more
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
            {[['9', 'Controllers'], ['107', 'Endpoints'], ['4', 'Roles']].map(([n, l]) => (
              <div key={l} style={{ background: 'var(--surface)', borderRadius: 12, border: '1px solid var(--border)', padding: '16px 12px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--accent)' }}>{n}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
