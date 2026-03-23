import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useSearchParams } from 'react-router-dom';
import { useTenantStore } from './store/tenantStore';
import { useAuthStore } from './store/authStore';
import './index.css';

// Lazy load actual pages
const Login = React.lazy(() => import('./pages/Login'));
const DashboardLayout = React.lazy(() => import('./components/DashboardLayout'));
const Overview = React.lazy(() => import('./pages/Overview'));
const Analytics = React.lazy(() => import('./pages/Analytics'));
const Settings = React.lazy(() => import('./pages/Settings'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

function App() {
  const { tenant, loading, error, fetchTenant } = useTenantStore();

  useEffect(() => {
    // 1. Resolve Tenant
    // Simulation: get ?tenant=XYZ or use subdomain in real world
    const urlParams = new URLSearchParams(window.location.search);
    const tenantParam = urlParams.get('tenant');
    const hostnameTenant = window.location.hostname.split('.')[0];
    const storedTenant = localStorage.getItem('tenantId');
    
    // Fallback order: url param > subdomain > stored tenant > default 'acme'
    let resolvedTenantId = tenantParam || 
      (hostnameTenant !== 'localhost' && hostnameTenant !== '127' ? hostnameTenant : null) || 
      storedTenant || 
      'acme';
    
    // Explicitly handle localhost edge cases
    if (resolvedTenantId === 'localhost' || resolvedTenantId === '127') {
      resolvedTenantId = 'acme';
    }

    // Persist for local simulation so it survives router navigation which drops query params
    localStorage.setItem('tenantId', resolvedTenantId);

    fetchTenant(resolvedTenantId);
  }, [fetchTenant]);

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
        <p className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Resolving Environment...</p>
      </div>
    );
  }

  if (error || !tenant) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <h1 style={{ color: '#ef4444' }}>Tenant Resolution Failed</h1>
        <p>{error}</p>
        <div style={{ marginTop: '1rem' }} className="glass-panel">
          <p style={{ padding: '1rem' }}>Try adding <code>?tenant=acme</code> or <code>?tenant=globex</code> to the URL.</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <React.Suspense fallback={<div className="glass-panel" style={{ margin: '2rem', padding: '2rem' }}>Loading Interface...</div>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="analytics" element={
              <RoleGuard allowedRoles={['admin', 'editor']}>
                <Analytics />
              </RoleGuard>
            } />
            <Route path="settings" element={
              <RoleGuard allowedRoles={['admin']}>
                <Settings />
              </RoleGuard>
            } />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </React.Suspense>
    </BrowserRouter>
  );
}

// Simple Router Guard Component
function RoleGuard({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: string[] }) {
  const { user } = useAuthStore();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return (
      <div className="glass-panel" style={{ padding: '2rem', margin: '2rem' }}>
        <h2 style={{ color: '#ef4444', marginBottom: '1rem' }}>Access Denied</h2>
        <p>Your role ({user.role}) does not have permission to view this page.</p>
      </div>
    );
  }

  return <>{children}</>;
}

export default App;
