import React from 'react';
import { useTenantStore } from '../store/tenantStore';

export default function Settings() {
  const { tenant } = useTenantStore();

  return (
    <div>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Tenant Settings</h1>
      <p style={{ opacity: 0.8, marginBottom: '2rem' }}>
        This page is strictly for <strong>admin</strong> users.
      </p>

      <div style={{ display: 'grid', gap: '2rem' }}>
        
        {/* Branding Configuration Readonly view */}
        <section className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Current Theme Profile</h2>
          
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {Object.entries(tenant?.theme || {}).map(([key, col]) => (
              <div key={key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ 
                  width: '60px', height: '60px', 
                  borderRadius: '12px', background: col as string,
                  boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                  border: '1px solid rgba(255,255,255,0.1)'
                }} title={col as string} />
                <span style={{ fontSize: '0.75rem', opacity: 0.8, fontFamily: 'monospace' }}>{key}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Feature Flags */}
        <section className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Feature Flags</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {Object.entries(tenant?.featureFlags || {}).map(([feature, isEnabled]) => (
              <div key={feature} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                <span style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>{feature}</span>
                <span style={{ 
                  padding: '0.2rem 0.6rem', 
                  borderRadius: '12px',
                  fontSize: '0.75rem', 
                  fontWeight: 600,
                  background: isEnabled ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                  color: isEnabled ? '#34d399' : '#f87171'
                }}>
                  {isEnabled ? 'ENABLED' : 'DISABLED'}
                </span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
