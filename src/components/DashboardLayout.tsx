import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useTenantStore } from '../store/tenantStore';
import { useAuthStore } from '../store/authStore';

export default function DashboardLayout() {
  const { tenant } = useTenantStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || !tenant) return null;

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* Sidebar */}
      <aside className="glass-panel" style={{ 
        width: '280px', 
        borderRadius: 0, 
        borderRight: 'var(--glass-border)', 
        borderLeft: 'none', borderTop: 'none', borderBottom: 'none',
        display: 'flex', flexDirection: 'column',
        padding: '2rem 1.5rem',
        background: `linear-gradient(180deg, var(--theme-surface), var(--theme-background))`
      }}>
        
        {/* Branding Area */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
          <div style={{ 
            width: '40px', height: '40px', 
            borderRadius: '12px', 
            background: 'var(--theme-primary)',
            boxShadow: 'var(--shadow-glow)'
          }} />
          <div>
            <h2 className="text-gradient" style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700 }}>{tenant.name}</h2>
            <span style={{ fontSize: '0.75rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '1px' }}>Dashboard</span>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', flex: 1 }}>
          <SidebarLink to="/overview">Overview</SidebarLink>
          {(user.role === 'admin' || user.role === 'editor') && <SidebarLink to="/analytics">Analytics</SidebarLink>}
          {user.role === 'admin' && <SidebarLink to="/settings">Settings</SidebarLink>}
        </nav>

        {/* User Card */}
        <div className="glass-panel" style={{ padding: '1.2rem', marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <p style={{ margin: 0, fontWeight: 600, fontSize: '0.9rem' }}>{user.email}</p>
            <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.7, textTransform: 'capitalize' }}>Role: {user.role}</p>
          </div>
          <button 
            className="btn-primary" 
            style={{ fontSize: '0.8rem', padding: '0.5rem', background: 'transparent', border: '1px solid var(--theme-primary)' }}
            onClick={() => logout()}
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '3rem', overflowY: 'auto' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ to, children }: { to: string, children: React.ReactNode }) {
  return (
    <NavLink 
      to={to} 
      style={({ isActive }) => ({
        padding: '0.8rem 1.2rem',
        borderRadius: '10px',
        textDecoration: 'none',
        color: isActive ? 'white' : 'var(--theme-text)',
        background: isActive ? 'var(--theme-primary)' : 'transparent',
        boxShadow: isActive ? 'var(--shadow-glow)' : 'none',
        transition: 'all 0.2s',
        opacity: isActive ? 1 : 0.8,
        fontWeight: isActive ? 600 : 400
      })}
    >
      {children}
    </NavLink>
  );
}
