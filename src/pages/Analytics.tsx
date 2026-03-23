import React from 'react';

export default function Analytics() {
  return (
    <div>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Analytics Dashboard</h1>
      <p style={{ opacity: 0.8, marginBottom: '2rem' }}>
        This page is protected by Role-Based Access Control. You can only see this if your role is <strong>admin</strong> or <strong>editor</strong>.
      </p>

      <div className="glass-panel" style={{ height: '400px', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ opacity: 0.5, fontStyle: 'italic' }}>Interactive charts would go here...</p>
      </div>
    </div>
  );
}
