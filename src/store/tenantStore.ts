import { create } from 'zustand';

export interface Theme {
  primary: string;
  primaryDark: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
}

export interface Tenant {
  id: string;
  name: string;
  theme: Theme;
  featureFlags: Record<string, boolean>;
}

interface TenantState {
  tenant: Tenant | null;
  loading: boolean;
  error: string | null;
  fetchTenant: (tenantId: string) => Promise<void>;
}

export const useTenantStore = create<TenantState>((set) => ({
  tenant: null,
  loading: true,
  error: null,
  fetchTenant: async (tenantId: string) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/tenant/${tenantId}`);
      if (!response.ok) throw new Error('Failed to fetch tenant configuration');
      const data = await response.json();
      
      // Apply Theme dynamically
      const root = document.documentElement;
      Object.entries(data.theme).forEach(([key, value]) => {
        // Convert camelCase to kebab-case (e.g., primaryDark -> primary-dark)
        const cssVarName = `--theme-${key.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase()}`;
        root.style.setProperty(cssVarName, value as string);
      });
      
      set({ tenant: data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
