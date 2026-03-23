import { http, HttpResponse } from 'msw';

const tenants = {
  acme: {
    id: 'acme',
    name: 'Acme Corporation',
    theme: {
      primary: '#3b82f6', // blue
      primaryDark: '#2563eb',
      accent: '#60a5fa',
      background: '#0f172a', // sleek dark slate
      surface: 'rgba(30, 41, 59, 0.7)', // glassmorphism
      text: '#f8fafc',
    },
    featureFlags: {
      newDashboard: true,
      betaAnalytics: false,
    },
  },
  globex: {
    id: 'globex',
    name: 'Globex Dynamics',
    theme: {
      primary: '#10b981', // emerald
      primaryDark: '#059669',
      accent: '#34d399',
      background: '#18181b', // sleek dark zinc
      surface: 'rgba(39, 39, 42, 0.7)',
      text: '#f4f4f5',
    },
    featureFlags: {
      newDashboard: false,
      betaAnalytics: true,
    },
  },
};

const users = [
  { id: '1', email: 'admin@acme.com', password: 'password', role: 'admin', tenantId: 'acme' },
  { id: '2', email: 'user@acme.com', password: 'password', role: 'viewer', tenantId: 'acme' },
  { id: '3', email: 'admin@globex.com', password: 'password', role: 'admin', tenantId: 'globex' },
];

export const handlers = [
  // Fetch tenant configuration
  http.get('/api/tenant/:tenantId', ({ params }) => {
    const { tenantId } = params;
    const tenant = tenants[tenantId as keyof typeof tenants];
    
    if (tenant) {
      return HttpResponse.json(tenant);
    }
    
    return new HttpResponse('Tenant not found', { status: 404 });
  }),

  // Login
  http.post('/api/auth/login', async ({ request }) => {
    const body = (await request.json()) as any;
    const { email, password, tenantId } = body;

    const user = users.find(
      (u) => u.email === email && u.password === password && u.tenantId === tenantId
    );

    if (user) {
      const { password, ...userWithoutPassword } = user;
      return HttpResponse.json({
        token: 'mock-jwt-token-xyz',
        user: userWithoutPassword,
      });
    }

    return new HttpResponse('Invalid credentials', { status: 401 });
  }),
];
