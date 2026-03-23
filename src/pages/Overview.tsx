import React from 'react';
import { useTenantStore } from '../store/tenantStore';
import { useAuthStore } from '../store/authStore';

export default function Overview() {
  const { tenant } = useTenantStore();
  const { user } = useAuthStore();

  if (!tenant || !user) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          Welcome back, {user.email.split('@')[0]}!
        </h1>
        <p style={{ opacity: 0.8, fontSize: '1.1rem' }}>Here is what's happening at {tenant.name} today.</p>
      </header>

      {/* Feature Flag Demo Section */}
      {tenant.featureFlags?.newDashboard && (
        <div className="glass-panel" style={{ 
          padding: '1.5rem', 
          background: 'linear-gradient(90deg, var(--theme-primary-dark), transparent)',
          borderLeft: '4px solid var(--theme-accent)'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ 
              background: 'var(--theme-accent)', color: '#000', fontSize: '0.7rem', 
              padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 'bold' 
            }}>NEW</span>
            Premium Dashboard Features Unlocked
          </h3>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '0.9rem' }}>
            Because the <code>newDashboard</code> feature flag is enabled for your tenant, you are seeing this advanced widget!
          </p>
        </div>
      )}

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        <StatCard title="Total Revenue" value="$42,500.00" trend="+14%" color="var(--theme-primary)" />
        <StatCard title="Active Users" value="1,249" trend="+5%" color="var(--theme-accent)" />
        <StatCard title="Server Response" value="45ms" trend="-2ms" color="#10b981" />
      </div>

      {/* Beta Analytics Widget Demo */}
      <div className="glass-panel" style={{ padding: '2rem', minHeight: '300px' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Recent Activity</h2>
        
        {tenant.featureFlags?.betaAnalytics ? (
          <div style={{ padding: '2rem', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '12px', textAlign: 'center' }}>
            <div style={{ 
              width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', 
              margin: '0 auto 1rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.5rem'
            }}>📊</div>
            <h3 className="text-gradient">Advanced Beta Analytics</h3>
            <p style={{ opacity: 0.7, maxWidth: '400px', margin: '1rem auto' }}>
              Your tenant has access to the beta analytics engine. Deep insights are rendering here.
            </p>
          </div>
        ) : (
          <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
            <p style={{ margin: '0 0 1rem 0' }}>Activity logs are currently standard for this tenant.</p>
            <ul style={{ paddingLeft: '1.5rem', opacity: 0.8 }}>
              <li>User created a new report</li>
              <li>System backup completed</li>
              <li>Invoice #1029 paid</li>
            </ul>
          </div>
        )}
      </div>

    </div>
  );
}

function StatCard({ title, value, trend, color }: { title: string, value: string, trend: string, color: string }) {
  const isPositive = trend.startsWith('+');
  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '1px' }}>{title}</p>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
        <h2 style={{ margin: 0, fontSize: '2.5rem', fontWeight: 700, color: color }}>{value}</h2>
        <span style={{ 
          marginBottom: '0.5rem',
          padding: '0.2rem 0.6rem', 
          borderRadius: '12px',
          fontSize: '0.8rem', 
          fontWeight: 600,
          background: isPositive ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
          color: isPositive ? '#34d399' : '#f87171'
        }}>
          {trend}
        </span>
      </div>
    </div>
  );
}
