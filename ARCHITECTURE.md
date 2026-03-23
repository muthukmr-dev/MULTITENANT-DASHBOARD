# Multi-Tenant Dashboard Architecture Guide

This document provides a comprehensive overview of the Multi-Tenant Admin Dashboard's architecture. It is designed to help the engineering team understand how a single frontend application context isolates branding, features, local state, and routing based on the active structural "Tenant."

---

## 🏗 High-Level Architecture Overview

The frontend architecture simulates a complex multi-tenant environment entirely in the browser using Mock Service Worker (MSW). At its core, it dynamically adapts **Theme**, **Feature Visibility**, and **Accessible Routes** in real-time based on the URL.

```mermaid
graph TD;
    Client((User Browser)) -->|Access URL '?tenant=globex'| AppInit[Application Initialization]
    
    subgraph Frontend Application [React + Vite]
        AppInit --> TR(Tenant Resolver)
        TR --> |Fetch Config| TS[Tenant Store - Zustand]
        TS --> |Injects CSS Vars| CSS(CSS Variable Engine)
        TS --> |Provides Flags| FF(Feature Flag Context)
        TR --> |Login Flow| AS[Auth Store - Zustand]
        AS --> RG(Role Guard / Protected Routes)
        RG --> Dash(Dashboard Views)
    end
    
    subgraph Mock API Layer [Mock Service Worker]
        TS -.-> |HTTP GET /api/tenant/globex| MSW[MSW Interceptor]
        AS -.-> |HTTP POST /api/auth/login| MSW
        MSW --> |Reads Mock DB| Handlers(Route Handlers)
        Handlers --> |Returns Config/Token| TS
    end
```

---

## 🧩 Architectural Pillars

The application relies heavily on five key pillars to achieve strict tenant scalability.

### 1. Tenant Resolution Layer
Before any React component is rendered, the application must identify which tenant operates the current environment. 

**Resolution Fallback Strategy:**
1. **Query Parameter:** `?tenant=acme` (Highest priority. Useful for fast local switching/testing)
2. **Subdomain Extraction:** parsing `acme.my-app.com` -> `acme`
3. **Persisted State:** Reading `localStorage.getItem('tenantId')` (Prevents context loss during React Router SPA navigations and browser refreshes).
4. **Default App:** Hardcoded fallback (e.g., `acme`).

```mermaid
sequenceDiagram
    participant B as Browser
    participant R as App Router
    participant S as Tenant Store
    participant API as Backend (MSW)
    
    B->>R: Open Dashboard
    R->>R: Extract Tenant ID (URL / Storage)
    R->>S: fetchTenant(tenantId)
    S->>API: GET /api/tenant/{tenantId}
    API-->>S: Return Config (Theme, Flags)
    S->>B: Inject CSS Variables into DOM
    S-->>R: Resolution Complete, Render UI!
```

### 2. Dynamic Theming Engine (CSS Variables)
To prevent shipping large bloated CSS files for multiple tenants (e.g., overriding Tailwind classes), the application relies solely on Native CSS Variables (`:root`). 
When the Tenant config is fetched, the `tenantStore` dynamically grabs the CSS Variables from the payload and injects them into the `document.documentElement.style`.

**Flow Example:**
1. Backend sends: `{ "theme": { "primary": "#10b981", "background": "#18181b" } }`
2. Zustand Store converts them and maps to the DOM: 
   - `--theme-primary: #10b981;`
   - `--theme-background: #18181b;`
3. The UI components immediately repaint without a browser reload.

### 3. Feature Flag Engine
Not every tenant buys the same "Plan", therefore not every UI component should execute.
In the tenant configuration payload, an object payload mapping `featureFlags` resolves which UI elements the user is allowed to see.
*Example Usage:* Beta Analytics widgets are guarded by checking `tenant.featureFlags?.betaAnalytics`. This cleanly isolates code.

### 4. Role-Based Access Control (RBAC)
While Tenants separate organizations, Roles separate users *within* that organization. The architecture leverages a purely declarative `<RoleGuard>` component wrapper around React Router definitions.
If an `authStore.user.role === 'viewer'` tries to navigate to `/settings`, the Route Guard intercepts the React Router pipeline, denies rendering, and displays an "Access Denied" fallback component.

### 5. API Mock Layer (MSW Wrapper)
To allow frontend-first development, we utilize Mock Service Worker. Instead of hardcoding static mock data into components (which pollutes logic), MSW acts as a Service Worker intercepting `fetch` calls right on the browser's network layer.
The components themselves think they are talking to a real API endpoint (`fetch('/api/tenant/abc')`), allowing seamless integration against a real backend URL in production by just turning off the service worker.

---

## 🗂 Directory Structure Mapping

To understand where the architecture lives in the repository:

*   **`src/main.tsx`**: Bootstraps the MSW intercepts *before* initializing React.
*   **`src/App.tsx`**: Contains the Tenant Resolution Logic and URL fallbacks, and the Router declarations.
*   **`src/store/tenantStore.ts`**: The core of Pillar 2 & 3. Triggers HTTP fetches, holds configuration, formats theme keys to CSS variables.
*   **`src/mocks/handlers.ts`**: The artificial database imitating a Multi-Tenant backend. holds isolated tenant configs and mock users.
*   **`src/index.css`**: The structural design system built strictly around the CSS variables mapped by the backend payload.
