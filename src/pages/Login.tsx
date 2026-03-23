import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useTenantStore } from '../store/tenantStore';

export default function Login() {
  const { tenant } = useTenantStore();
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, tenantId: tenant?.id }),
      });

      if (!response.ok) {
        throw new Error('Invalid credentials. Check roles.');
      }

      const data = await response.json();
      login(data.user, data.token);
      navigate('/overview');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!tenant) return null;

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: `radial-gradient(circle at top right, var(--theme-primary) 0%, transparent 40%), radial-gradient(circle at bottom left, var(--theme-accent) 0%, transparent 40%)`,
      backgroundColor: 'var(--theme-background)'
    }}>
      <div className="glass-panel" style={{ 
        width: '100%', 
        maxWidth: '440px', 
        padding: '3rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem'
      }}>
        
        {/* Branding header */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '60px', height: '60px', 
            borderRadius: '16px', 
            background: 'var(--theme-primary)',
            boxShadow: 'var(--shadow-glow)',
            margin: '0 auto 1.5rem auto'
          }} />
          <h1 className="text-gradient" style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>Welcome Back</h1>
          <p style={{ margin: 0, opacity: 0.7 }}>Sign in to {tenant.name} Workspace</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 500, opacity: 0.9 }}>Email address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ex: admin@acme.com"
              style={{
                width: '100%', padding: '0.875rem',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                background: 'rgba(0, 0, 0, 0.2)',
                color: 'white',
                fontFamily: 'var(--font-sans)',
                outline: 'none',
                transition: 'border 0.2s, box-shadow 0.2s'
              }}
            />
            <p style={{ fontSize: '0.75rem', opacity: 0.5, marginTop: '0.25rem' }}>
              Hint: use <i>admin@{tenant.id}.com</i> or <i>user@{tenant.id}.com</i>
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 500, opacity: 0.9 }}>Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%', padding: '0.875rem',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                background: 'rgba(0, 0, 0, 0.2)',
                color: 'white',
                fontFamily: 'var(--font-sans)',
                outline: 'none',
                transition: 'border 0.2s, box-shadow 0.2s'
              }}
            />
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            disabled={loading}
            style={{ marginTop: '1rem', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
