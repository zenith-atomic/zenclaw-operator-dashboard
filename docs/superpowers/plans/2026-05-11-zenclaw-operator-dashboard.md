# Zenclaw Operator Dashboard — Implementation Plan

> **REQUIRED SUB-SKILL:** Use superpowers:subagent-driven-development (recommended) for implementation
> **Goal:** Phase A + B — full operator dashboard shell with pipeline board, command center, lead cards, drawer/full-page interaction, heavy inline editing
> **Architecture:** React + Vite static frontend, local Node/Express API, Redis + BullMQ backend (existing)
> **Tech Stack:** React, Vite, React Router, CSS modules (no Tailwind), axios, React Query

---

## File Structure

```
zenclaw/operator-dashboard/
├── docs/
│   └── superpowers/
│       └── plans/
│           └── 2026-05-11-zenclaw-operator-dashboard.md
├── src/
│   ├── api/
│   │   ├── client.js          # axios instance with base URL config
│   │   ├── leads.js           # leads CRUD: list, get, update, move
│   │   ├── approvals.js       # approval list, approve, reject
│   │   └── runs.js            # trigger pipeline run, get run status
│   ├── components/
│   │   ├── Board/
│   │   │   ├── Board.jsx              # board container
│   │   │   ├── BoardColumn.jsx        # single column (stage)
│   │   │   ├── LeadCard.jsx           # card for one lead
│   │   │   └── Board.module.css
│   │   ├── Drawer/
│   │   │   ├── Drawer.jsx             # right-side drawer with lead detail
│   │   │   ├── Drawer.module.css
│   │   │   ├── LeadHeader.jsx         # name, score, tier, source, stage
│   │   │   ├── ContactInfo.jsx       # contact + business info
│   │   │   ├── EnrichmentSnapshot.jsx # enrichment/evidence snapshot
│   │   │   ├── ScoreBreakdown.jsx     # score + breakdown
│   │   │   ├── PainSignals.jsx       # pain signals display
│   │   │   ├── DraftPreview.jsx       # current draft preview
│   │   │   ├── PromptOverrides.jsx    # prompt override display/edit
│   │   │   ├── Notes.jsx              # notes display/edit
│   │   │   └── ActivityTimeline.jsx   # activity log
│   │   ├── LeadPage/
│   │   │   ├── LeadPage.jsx           # full lead page (from drawer expand)
│   │   │   ├── IntelligencePanel.jsx  # top: evidence, score, signals
│   │   │   ├── DraftingWorkspace.jsx  # bottom: draft + overrides
│   │   │   └── LeadPage.module.css
│   │   ├── CommandCenter/
│   │   │   ├── CommandCenter.jsx      # container for metrics rows
│   │   │   ├── BottleneckRow.jsx      # queue health, stuck counts, failures
│   │   │   ├── MetricsRow.jsx          # qualified, drafted, pending, booked
│   │   │   ├── AlertsRow.jsx          # warnings, activity feed, quick links
│   │   │   └── CommandCenter.module.css
│   │   ├── ApprovalInbox/
│   │   │   ├── ApprovalInbox.jsx
│   │   │   ├── ApprovalCard.jsx
│   │   │   └── ApprovalInbox.module.css
│   │   └── common/
│   │       ├── InlineEdit.jsx         # generic inline edit field
│   │       ├── Badge.jsx              # tier/score badges
│   │       ├── WarningDialog.jsx      # warning modal for sensitive actions
│   │       ├── Spinner.jsx
│   │       └── common.module.css
│   ├── pages/
│   │   ├── Dashboard.jsx             # main landing: board + command center
│   │   ├── Leads.jsx                 # searchable/filterable list view
│   │   ├── ApprovalInbox.jsx
│   │   ├── OpsConsole.jsx            # jobs, retries, failures, logs, queue
│   │   └── Settings.jsx              # prompts, routing, scoring, toggles
│   ├── hooks/
│   │   ├── useLeads.js              # React Query hooks for leads
│   │   ├── useRuns.js               # pipeline run hooks
│   │   └── useCommandCenter.js       # command center metrics hooks
│   ├── styles/
│   │   ├── global.css               # CSS variables, reset, base
│   │   └── theme.css                # color tokens, spacing
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── favicon.svg
├── index.html
├── vite.config.js
├── package.json
└── .env.example
```

---

## Environment Configuration

**`.env.example`**
```
VITE_API_BASE_URL=http://localhost:3000
```

**`vite.config.js`** — vite config with React plugin, env handling.

---

## Task List

### Task 1: Project Init

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `.env.example`

**Steps:**
- [ ] **Step 1: Write `package.json`**
```json
{
  "name": "zenclaw-operator-dashboard",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview --port 4173 --host 0.0.0.0",
    "lint": "eslint src --ext js,jsx"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0",
    "axios": "^1.7.7",
    "@tanstack/react-query": "^5.56.2"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.1",
    "vite": "^5.4.8"
  }
}
```
- [ ] **Step 2: Write `vite.config.js`**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_API_BASE_URL || 'http://localhost:3000',
        changeOrigin: true
      }
    }
  },
  preview: {
    port: 4173,
    host: '0.0.0.0'
  }
})
```
- [ ] **Step 3: Write `index.html`**
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Zenclaw Operator Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```
- [ ] **Step 4: Write `.env.example`**
```
VITE_API_BASE_URL=http://localhost:3000
```
- [ ] **Step 5: Run `npm install` inside `/home/ai/.openclaw/workspace/zenclaw/operator-dashboard/`**
- [ ] **Step 6: Verify dev server starts without error**

---

### Task 2: Routing & App Shell

**Files:**
- Create: `src/main.jsx`
- Create: `src/App.jsx`
- Create: `src/styles/global.css`
- Create: `src/styles/theme.css`

**Steps:**
- [ ] **Step 1: Write `src/main.jsx`**
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import './styles/global.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30000,
      retry: 2
    }
  }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
)
```
- [ ] **Step 2: Write `src/App.jsx`**
```jsx
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import ApprovalInboxPage from './pages/ApprovalInbox'
import OpsConsole from './pages/OpsConsole'
import Settings from './pages/Settings'

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/approvals" element={<ApprovalInboxPage />} />
        <Route path="/ops" element={<OpsConsole />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  )
}
```
- [ ] **Step 3: Write `src/styles/global.css`**
```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  /* Theme tokens (referenced in theme.css) */
  --color-bg: #0f1117;
  --color-surface: #1a1d27;
  --color-border: #2a2d3a;
  --color-text-primary: #e8eaf0;
  --color-text-secondary: #8b8fa8;
  --color-accent: #6c63ff;
  --color-accent-hover: #5a52e0;
  --color-success: #22c55e;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --color-stage-sourced: #3b82f6;
  --color-stage-enriched: #8b5cf6;
  --color-stage-qualified: #06b6d4;
  --color-stage-drafted: #f59e0b;
  --color-stage-pending: #ef4444;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --font-sans: system-ui, -apple-system, sans-serif;
}

html, body {
  height: 100%;
  background: var(--color-bg);
  color: var(--color-text-primary);
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 1.5;
}

#root {
  height: 100%;
}

a { color: var(--color-accent); text-decoration: none; }
button { cursor: pointer; font-family: inherit; }
input, textarea, select { font-family: inherit; }
```
- [ ] **Step 4: Write `src/styles/theme.css`** (empty placeholder for extension)
- [ ] **Step 5: Run `npm run dev` — verify blank page loads without console errors**

---

### Task 3: Main Layout + Nav

**Files:**
- Create: `src/components/layout/MainLayout.jsx`
- Create: `src/components/layout/MainLayout.module.css`
- Create: `src/components/layout/Sidebar.jsx`
- Create: `src/components/layout/Sidebar.module.css`

**Steps:**
- [ ] **Step 1: Write `src/components/layout/MainLayout.jsx`**
```jsx
import Sidebar from './Sidebar'
import styles from './MainLayout.module.css'

export default function MainLayout({ children }) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <main className={styles.content}>
        {children}
      </main>
    </div>
  )
}
```
- [ ] **Step 2: Write `src/components/layout/MainLayout.module.css`**
```css
.shell {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.content {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}
```
- [ ] **Step 3: Write `src/components/layout/Sidebar.jsx`**
```jsx
import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

const NAV = [
  { to: '/',        label: 'Dashboard',      icon: '◈' },
  { to: '/leads',   label: 'Leads',           icon: '◉' },
  { to: '/approvals', label: 'Approval Inbox', icon: '◈' },
  { to: '/ops',     label: 'Ops Console',      icon: '◈' },
  { to: '/settings', label: 'Settings',        icon: '◈' },
]

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.brandIcon}>◎</span>
        <span className={styles.brandName}>Zenclaw</span>
      </div>
      <nav className={styles.nav}>
        {NAV.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className={styles.footer}>
        <span className={styles.version}>v0.1.0</span>
      </div>
    </aside>
  )
}
```
- [ ] **Step 4: Write `src/components/layout/Sidebar.module.css`**
```css
.sidebar {
  width: 200px;
  flex-shrink: 0;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  padding: 16px 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px 24px;
}

.brandIcon { font-size: 20px; color: var(--color-accent); }
.brandName { font-size: 15px; font-weight: 600; color: var(--color-text-primary); }

.nav { flex: 1; display: flex; flex-direction: column; gap: 2px; padding: 0 8px; }

.navItem {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-size: 13px;
  transition: background 0.15s, color 0.15s;
}

.navItem:hover { background: rgba(255,255,255,0.05); color: var(--color-text-primary); }
.navItem.active { background: var(--color-accent); color: #fff; }

.navIcon { font-size: 14px; }
.navLabel {}

.footer { padding: 12px 16px; }
.version { font-size: 11px; color: var(--color-text-secondary); }
```
- [ ] **Step 5: Create placeholder pages so App.jsx doesn't break:**
  - Write `src/pages/Dashboard.jsx` (placeholder: `export default function Dashboard(){ return <div>Dashboard</div> }`)
  - Write `src/pages/Leads.jsx` (placeholder)
  - Write `src/pages/ApprovalInbox.jsx` (placeholder)
  - Write `src/pages/OpsConsole.jsx` (placeholder)
  - Write `src/pages/Settings.jsx` (placeholder)
- [ ] **Step 6: Run dev — verify nav + layout renders**

---

### Task 4: API Client + Service Layer

**Files:**
- Create: `src/api/client.js`
- Create: `src/api/leads.js`
- Create: `src/api/approvals.js`
- Create: `src/api/runs.js`

**Steps:**
- [ ] **Step 1: Write `src/api/client.js`**
```js
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
})

// Response interceptor for error normalization
apiClient.interceptors.response.use(
  res => res.data,
  err => {
    const msg = err.response?.data?.message || err.message || 'API error'
    return Promise.reject(new Error(msg))
  }
)
```
- [ ] **Step 2: Write `src/api/leads.js`**
```js
import { apiClient } from './client'

export const leadsApi = {
  list: (params) => apiClient.get('/api/leads', { params }),
  get: (id) => apiClient.get(`/api/leads/${id}`),
  update: (id, data) => apiClient.patch(`/api/leads/${id}`, data),
  move: (id, stage) => apiClient.post(`/api/leads/${id}/move`, { stage }),
  search: (q) => apiClient.get('/api/leads/search', { params: { q } }),
  bulkUpdate: (ids, data) => apiClient.post('/api/leads/bulk', { ids, ...data }),
}
```
- [ ] **Step 3: Write `src/api/approvals.js`**
```js
import { apiClient } from './client'

export const approvalsApi = {
  list: () => apiClient.get('/api/approvals'),
  get: (id) => apiClient.get(`/api/approvals/${id}`),
  approve: (id) => apiClient.post(`/api/approvals/${id}/approve`),
  reject: (id, reason) => apiClient.post(`/api/approvals/${id}/reject`, { reason }),
  requestRevision: (id, notes) => apiClient.post(`/api/approvals/${id}/revision`, { notes }),
}
```
- [ ] **Step 4: Write `src/api/runs.js`**
```js
import { apiClient } from './client'

export const runsApi = {
  trigger: (options) => apiClient.post('/api/runs', options || {}),
  status: (runId) => apiClient.get(`/api/runs/${runId}`),
  list: () => apiClient.get('/api/runs'),
  cancel: (runId) => apiClient.post(`/api/runs/${runId}/cancel`),
}
```
- [ ] **Step 5: Verify api folder has no syntax errors by running `npm run lint` (no errors)**

---

### Task 5: Dashboard — Pipeline Board

**Files:**
- Create: `src/components/Board/Board.jsx`
- Create: `src/components/Board/BoardColumn.jsx`
- Create: `src/components/Board/LeadCard.jsx`
- Create: `src/components/Board/Board.module.css`

**Steps:**
- [ ] **Step 1: Write `src/components/Board/LeadCard.jsx`**
```jsx
import styles from './Board.module.css'

const STAGE_COLORS = {
  sourced: 'var(--color-stage-sourced)',
  enriched: 'var(--color-stage-enriched)',
  qualified: 'var(--color-stage-qualified)',
  drafted: 'var(--color-stage-drafted)',
  pending_approval: 'var(--color-stage-pending)',
}

export default function LeadCard({ lead, onClick }) {
  return (
    <div className={styles.card} onClick={() => onClick(lead)}>
      <div className={styles.cardHeader}>
        <span className={styles.businessName}>{lead.businessName || lead.business_name || 'Unnamed'}</span>
        <span className={styles.score}>{lead.score ?? '—'}</span>
      </div>
      <div className={styles.cardMeta}>
        <span className={styles.contact}>{lead.contactName || lead.contact_name || ''}</span>
        {lead.tier && <span className={styles.tier} data-tier={lead.tier}>{lead.tier}</span>}
      </div>
      {lead.topPainSignal && (
        <div className={styles.painSignal}>
          <span className={styles.painLabel}>Pain:</span> {lead.topPainSignal}
        </div>
      )}
      <div className={styles.cardFooter}>
        <span className={styles.source}>{lead.source || lead.lead_source || ''}</span>
        <span className={styles.lastUpdate}>{formatRelative(lead.updatedAt || lead.updated_at)}</span>
      </div>
    </div>
  )
}

function formatRelative(dateStr) {
  if (!dateStr) return ''
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}
```
- [ ] **Step 2: Write `src/components/Board/BoardColumn.jsx`**
```jsx
import LeadCard from './LeadCard'
import styles from './Board.module.css'

export default function BoardColumn({ stage, leads, stageColor, onCardClick }) {
  return (
    <div className={styles.column}>
      <div className={styles.columnHeader} style={{ borderTopColor: stageColor }}>
        <span className={styles.columnTitle}>{stageLabels[stage] || stage}</span>
        <span className={styles.columnCount}>{leads.length}</span>
      </div>
      <div className={styles.columnBody}>
        {leads.map(lead => (
          <LeadCard key={lead.id || lead._id} lead={lead} onClick={onCardClick} />
        ))}
        {leads.length === 0 && (
          <div className={styles.emptyColumn}>No leads</div>
        )}
      </div>
    </div>
  )
}

const stageLabels = {
  sourced: 'Sourced',
  enriched: 'Enriched',
  qualified: 'Qualified',
  drafted: 'Drafted',
  pending_approval: 'Pending Approval',
}
```
- [ ] **Step 3: Write `src/components/Board/Board.jsx`**
```jsx
import BoardColumn from './BoardColumn'
import styles from './Board.module.css'

const STAGES = ['sourced', 'enriched', 'qualified', 'drafted', 'pending_approval']

const STAGE_COLORS = {
  sourced: 'var(--color-stage-sourced)',
  enriched: 'var(--color-stage-enriched)',
  qualified: 'var(--color-stage-qualified)',
  drafted: 'var(--color-stage-drafted)',
  pending_approval: 'var(--color-stage-pending)',
}

export default function Board({ leads = [], onCardClick }) {
  const byStage = {}
  for (const s of STAGES) byStage[s] = []
  for (const lead of leads) {
    const stage = lead.stage || 'sourced'
    if (!byStage[stage]) byStage[stage] = []
    byStage[stage].push(lead)
  }

  return (
    <div className={styles.board}>
      {STAGES.map(stage => (
        <BoardColumn
          key={stage}
          stage={stage}
          leads={byStage[stage] || []}
          stageColor={STAGE_COLORS[stage]}
          onCardClick={onCardClick}
        />
      ))}
    </div>
  )
}
```
- [ ] **Step 4: Write `src/components/Board/Board.module.css`**
```css
.board {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 8px;
  min-height: 400px;
}

.column {
  flex: 1;
  min-width: 220px;
  max-width: 280px;
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
}

.columnHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-top: 3px solid;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  background: rgba(255,255,255,0.03);
}

.columnTitle { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-secondary); }
.columnCount { font-size: 12px; background: var(--color-border); color: var(--color-text-secondary); padding: 1px 7px; border-radius: 10px; }

.columnBody { flex: 1; padding: 8px; display: flex; flex-direction: column; gap: 6px; overflow-y: auto; max-height: 500px; }

.emptyColumn { color: var(--color-text-secondary); font-size: 12px; text-align: center; padding: 20px 0; }

/* Card */
.card {
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 10px 12px;
  cursor: pointer;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.card:hover { border-color: var(--color-accent); box-shadow: 0 2px 8px rgba(108,99,255,0.15); }

.cardHeader { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; }
.businessName { font-size: 13px; font-weight: 600; color: var(--color-text-primary); }
.score { font-size: 16px; font-weight: 700; color: var(--color-accent); }

.cardMeta { display: flex; align-items: center; gap: 6px; margin-bottom: 4px; }
.contact { font-size: 12px; color: var(--color-text-secondary); }
.tier { font-size: 10px; padding: 1px 6px; border-radius: 4px; font-weight: 600; text-transform: uppercase; }
.tier[data-tier="A"] { background: #22c55e33; color: #22c55e; }
.tier[data-tier="B"] { background: #f59e0b33; color: #f59e0b; }
.tier[data-tier="C"] { background: #ef444433; color: #ef4444; }

.painSignal { font-size: 11px; color: var(--color-text-secondary); margin-bottom: 6px; }
.painLabel { color: var(--color-danger); font-weight: 600; }

.cardFooter { display: flex; justify-content: space-between; align-items: center; }
.source { font-size: 11px; color: var(--color-text-secondary); }
.lastUpdate { font-size: 10px; color: var(--color-text-secondary); }
```
- [ ] **Step 5: Update `src/pages/Dashboard.jsx` to use Board — wire to React Query `useQuery(['leads'])` and pass to Board**

---

### Task 6: Dashboard — Sticky Top Bar with Run Pipeline CTA

**Files:**
- Create: `src/components/TopBar/TopBar.jsx`
- Create: `src/components/TopBar/TopBar.module.css`
- Modify: `src/pages/Dashboard.jsx`

**Steps:**
- [ ] **Step 1: Write `src/components/TopBar/TopBar.jsx`**
```jsx
import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { runsApi } from '../api/runs'
import styles from './TopBar.module.css'

export default function TopBar({ onSearch, onFilterChange }) {
  const [searchVal, setSearchVal] = useState('')
  const queryClient = useQueryClient()

  const runMutation = useMutation({
    mutationFn: () => runsApi.trigger(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['runs'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    }
  })

  const handleSearch = (e) => {
    setSearchVal(e.target.value)
    onSearch?.(e.target.value)
  }

  return (
    <div className={styles.topBar}>
      <div className={styles.left}>
        <button
          className={styles.runBtn}
          onClick={() => runMutation.mutate()}
          disabled={runMutation.isPending}
        >
          {runMutation.isPending ? '⏳ Running…' : '▶ Run pipeline / Refresh data'}
        </button>
      </div>
      <div className={styles.right}>
        <input
          className={styles.search}
          placeholder="Search leads…"
          value={searchVal}
          onChange={handleSearch}
        />
      </div>
    </div>
  )
}
```
- [ ] **Step 2: Write `src/components/TopBar/TopBar.module.css`**
```css
.topBar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  margin-bottom: 16px;
  gap: 16px;
}

.left { display: flex; align-items: center; gap: 12px; }
.right { display: flex; align-items: center; gap: 8px; }

.runBtn {
  background: var(--color-accent);
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 600;
  transition: background 0.15s;
  display: flex;
  align-items: center;
  gap: 6px;
}

.runBtn:hover:not(:disabled) { background: var(--color-accent-hover); }
.runBtn:disabled { opacity: 0.6; cursor: not-allowed; }

.search {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  padding: 7px 12px;
  border-radius: var(--radius-md);
  font-size: 13px;
  width: 260px;
  outline: none;
  transition: border-color 0.15s;
}

.search:focus { border-color: var(--color-accent); }
.search::placeholder { color: var(--color-text-secondary); }
```
- [ ] **Step 3: Write `src/hooks/useLeads.js`**
```js
import { useQuery } from '@tanstack/react-query'
import { leadsApi } from '../api/leads'

export function useLeads(params) {
  return useQuery({
    queryKey: ['leads', params],
    queryFn: () => leadsApi.list(params),
  })
}
```
- [ ] **Step 4: Write `src/hooks/useRuns.js`**
```js
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { runsApi } from '../api/runs'

export function useTriggerRun() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: runsApi.trigger,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['leads'] })
      qc.invalidateQueries({ queryKey: ['runs'] })
    }
  })
}

export function useRunStatus(runId) {
  return useQuery({
    queryKey: ['runs', runId],
    queryFn: () => runsApi.status(runId),
    enabled: !!runId,
    refetchInterval: 5000,
  })
}
```
- [ ] **Step 5: Write `src/pages/Dashboard.jsx`**
```jsx
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import TopBar from '../components/TopBar/TopBar'
import Board from '../components/Board/Board'
import CommandCenter from '../components/CommandCenter/CommandCenter'
import Drawer from '../components/Drawer/Drawer'
import { leadsApi } from '../api/leads'

export default function Dashboard() {
  const [selectedLead, setSelectedLead] = useState(null)
  const [search, setSearch] = useState('')

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['leads', search],
    queryFn: () => search
      ? leadsApi.search(search).then(r => r.data || r)
      : leadsApi.list().then(r => r.data || r),
  })

  return (
    <div>
      <TopBar onSearch={setSearch} />
      {isLoading ? <div>Loading pipeline…</div> : (
        <Board leads={leads} onCardClick={setSelectedLead} />
      )}
      <CommandCenter />
      <Drawer lead={selectedLead} onClose={() => setSelectedLead(null)} />
    </div>
  )
}
```
- [ ] **Step 6: Run dev — verify top bar + board renders**

---

### Task 7: Command Center

**Files:**
- Create: `src/components/CommandCenter/CommandCenter.jsx`
- Create: `src/components/CommandCenter/BottleneckRow.jsx`
- Create: `src/components/CommandCenter/MetricsRow.jsx`
- Create: `src/components/CommandCenter/AlertsRow.jsx`
- Create: `src/components/CommandCenter/CommandCenter.module.css`
- Create: `src/hooks/useCommandCenter.js`

**Steps:**
- [ ] **Step 1: Write `src/hooks/useCommandCenter.js`**
```js
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../api/client'

export function useCommandCenter() {
  return useQuery({
    queryKey: ['commandCenter'],
    queryFn: () => apiClient.get('/api/dashboard'),
    refetchInterval: 30000,
  })
}
```
- [ ] **Step 2: Write `src/components/CommandCenter/BottleneckRow.jsx`**
```jsx
import styles from './CommandCenter.module.css'

export default function BottleneckRow({ data }) {
  const {
    queueHealth = 'unknown',
    stuckCounts = {},
    failureCount = 0,
    retryCount = 0,
    lastRunSummary = '',
  } = data || {}

  return (
    <div className={styles.row}>
      <div className={styles.rowLabel}>Machine Health</div>
      <div className={styles.rowItems}>
        <div className={styles.metric} data-health={queueHealth}>
          <span className={styles.metricLabel}>Queue</span>
          <span className={styles.metricValue}>{queueHealth}</span>
        </div>
        {Object.entries(stuckCounts).map(([stage, count]) => (
          <div key={stage} className={styles.metric}>
            <span className={styles.metricLabel}>Stuck: {stage}</span>
            <span className={styles.metricValue}>{count}</span>
          </div>
        ))}
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Failures</span>
          <span className={styles.metricValue} data-danger={failureCount > 0}>{failureCount}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Retries</span>
          <span className={styles.metricValue}>{retryCount}</span>
        </div>
        {lastRunSummary && (
          <div className={styles.runSummary}>{lastRunSummary}</div>
        )}
      </div>
    </div>
  )
}
```
- [ ] **Step 3: Write `src/components/CommandCenter/MetricsRow.jsx`**
```jsx
import styles from './CommandCenter.module.css'

export default function MetricsRow({ data }) {
  const {
    qualifiedToday = 0,
    draftedToday = 0,
    pendingApprovalCount = 0,
    bookedValue = 0,
    projectedValue = 0,
  } = data || {}

  return (
    <div className={styles.row}>
      <div className={styles.rowLabel}>Output</div>
      <div className={styles.rowItems}>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Qualified today</span>
          <span className={styles.metricValue}>{qualifiedToday}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Drafted today</span>
          <span className={styles.metricValue}>{draftedToday}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Pending approval</span>
          <span className={styles.metricValue}>{pendingApprovalCount}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Booked</span>
          <span className={styles.metricValue}>${bookedValue?.toLocaleString() ?? 0}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Projected</span>
          <span className={styles.metricValue}>${projectedValue?.toLocaleString() ?? 0}</span>
        </div>
      </div>
    </div>
  )
}
```
- [ ] **Step 4: Write `src/components/CommandCenter/AlertsRow.jsx`**
```jsx
import { Link } from 'react-router-dom'
import styles from './CommandCenter.module.css'

export default function AlertsRow({ data }) {
  const { warnings = [], recentActivity = [], failedJobs = 0 } = data || {}

  return (
    <div className={styles.row}>
      <div className={styles.rowLabel}>Operator</div>
      <div className={styles.rowItems}>
        {warnings.map((w, i) => (
          <div key={i} className={styles.alert}>
            <span className={styles.alertIcon}>⚠</span>
            <span>{w}</span>
          </div>
        ))}
        {recentActivity.slice(0, 3).map((a, i) => (
          <div key={i} className={styles.activityItem}>
            <span className={styles.activityTime}>{formatTime(a.timestamp)}</span>
            <span>{a.message}</span>
          </div>
        ))}
        {failedJobs > 0 && (
          <Link to="/ops" className={styles.opsLink}>
            {failedJobs} failed job{failedJobs > 1 ? 's' : ''} — view in Ops Console →
          </Link>
        )}
      </div>
    </div>
  )
}

function formatTime(ts) {
  if (!ts) return ''
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
```
- [ ] **Step 5: Write `src/components/CommandCenter/CommandCenter.jsx`**
```jsx
import { useCommandCenter } from '../../hooks/useCommandCenter'
import BottleneckRow from './BottleneckRow'
import MetricsRow from './MetricsRow'
import AlertsRow from './AlertsRow'
import styles from './CommandCenter.module.css'

export default function CommandCenter() {
  const { data, isLoading } = useCommandCenter()

  if (isLoading) return null

  return (
    <div className={styles.cc}>
      <div className={styles.ccTitle}>Command Center</div>
      <BottleneckRow data={data} />
      <MetricsRow data={data} />
      <AlertsRow data={data} />
    </div>
  )
}
```
- [ ] **Step 6: Write `src/components/CommandCenter/CommandCenter.module.css`**
```css
.cc {
  margin-top: 24px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 16px;
}

.ccTitle { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-text-secondary); margin-bottom: 16px; }

.row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border);
}
.row:last-child { border-bottom: none; padding-bottom: 0; }

.rowLabel { font-size: 11px; font-weight: 600; text-transform: uppercase; color: var(--color-text-secondary); width: 80px; flex-shrink: 0; padding-top: 2px; }

.rowItems { display: flex; flex-wrap: wrap; gap: 12px; flex: 1; align-items: flex-start; }

.metric { display: flex; flex-direction: column; gap: 2px; }
.metricLabel { font-size: 10px; color: var(--color-text-secondary); }
.metricValue { font-size: 15px; font-weight: 700; color: var(--color-text-primary); }
.metricValue[data-danger="true"] { color: var(--color-danger); }

.metric[data-health="healthy"] .metricValue { color: var(--color-success); }
.metric[data-health="degraded"] .metricValue { color: var(--color-warning); }
.metric[data-health="down"] .metricValue { color: var(--color-danger); }

.runSummary { font-size: 12px; color: var(--color-text-secondary); padding: 4px 0; }

.alert { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--color-warning); }
.alertIcon { font-size: 14px; }

.activityItem { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--color-text-secondary); }
.activityTime { font-size: 10px; color: var(--color-text-secondary); min-width: 40px; }

.opsLink { font-size: 12px; color: var(--color-accent); }
```
- [ ] **Step 7: Verify CommandCenter renders on Dashboard page**

---

### Task 8: Drawer — Lead Detail Right Panel

**Files:**
- Create: `src/components/Drawer/Drawer.jsx`
- Create: `src/components/Drawer/Drawer.module.css`
- Create: `src/components/Drawer/LeadHeader.jsx`
- Create: `src/components/Drawer/ContactInfo.jsx`
- Create: `src/components/Drawer/EnrichmentSnapshot.jsx`
- Create: `src/components/Drawer/ScoreBreakdown.jsx`
- Create: `src/components/Drawer/PainSignals.jsx`
- Create: `src/components/Drawer/DraftPreview.jsx`
- Create: `src/components/Drawer/PromptOverrides.jsx`
- Create: `src/components/Drawer/Notes.jsx`
- Create: `src/components/Drawer/ActivityTimeline.jsx`

**Steps:**
- [ ] **Step 1: Write `src/components/Drawer/Drawer.jsx`**
```jsx
import { useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import LeadHeader from './LeadHeader'
import ContactInfo from './ContactInfo'
import EnrichmentSnapshot from './EnrichmentSnapshot'
import ScoreBreakdown from './ScoreBreakdown'
import PainSignals from './PainSignals'
import DraftPreview from './DraftPreview'
import PromptOverrides from './PromptOverrides'
import Notes from './Notes'
import ActivityTimeline from './ActivityTimeline'
import { leadsApi } from '../../api/leads'
import styles from './Drawer.module.css'

export default function Drawer({ lead, onClose }) {
  const queryClient = useQueryClient()

  const updateMutation = useMutation({
    mutationFn: (data) => leadsApi.update(lead.id || lead._id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['leads'] })
  })

  const moveMutation = useMutation({
    mutationFn: (stage) => leadsApi.move(lead.id || lead._id, stage),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['leads'] })
  })

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  if (!lead) return null

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />
      <div className={styles.drawer}>
        <div className={styles.drawerHeader}>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
          <button
            className={styles.expandBtn}
            onClick={() => window.location.href = `/leads/${lead.id || lead._id}`}
          >
            ↗ Expand full page
          </button>
        </div>

        <div className={styles.drawerBody}>
          <LeadHeader lead={lead} onUpdate={updateMutation.mutate} />
          <ContactInfo lead={lead} onUpdate={updateMutation.mutate} />
          <EnrichmentSnapshot lead={lead} />
          <ScoreBreakdown lead={lead} onUpdate={updateMutation.mutate} />
          <PainSignals lead={lead} onUpdate={updateMutation.mutate} />
          <DraftPreview lead={lead} />
          <PromptOverrides lead={lead} onUpdate={updateMutation.mutate} />
          <Notes lead={lead} onUpdate={updateMutation.mutate} />
          <ActivityTimeline lead={lead} />
        </div>

        <div className={styles.drawerFooter}>
          <button className={styles.stageBtn} onClick={() => moveMutation.mutate('qualified')}>→ Qualified</button>
          <button className={styles.stageBtn} onClick={() => moveMutation.mutate('drafted')}>→ Drafted</button>
          <button className={styles.stageBtn} onClick={() => moveMutation.mutate('pending_approval')}>→ Pending Approval</button>
        </div>
      </div>
    </>
  )
}
```
- [ ] **Step 2: Write `src/components/Drawer/Drawer.module.css`**
```css
.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 100;
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 480px;
  background: var(--color-surface);
  border-left: 1px solid var(--color-border);
  z-index: 101;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.drawerHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-border);
  flex-shrink: 0;
}

.closeBtn {
  background: none;
  border: none;
  color: var(--color-text-secondary);
  font-size: 18px;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
}
.closeBtn:hover { background: rgba(255,255,255,0.1); color: var(--color-text-primary); }

.expandBtn {
  background: none;
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: 12px;
  padding: 4px 10px;
  border-radius: var(--radius-sm);
}
.expandBtn:hover { border-color: var(--color-accent); color: var(--color-accent); }

.drawerBody {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.drawerFooter {
  padding: 12px 16px;
  border-top: 1px solid var(--color-border);
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.stageBtn {
  flex: 1;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: 11px;
  padding: 6px 8px;
  border-radius: var(--radius-sm);
  transition: all 0.15s;
}
.stageBtn:hover { border-color: var(--color-accent); color: var(--color-accent); }
```
- [ ] **Step 3: Write sub-components** (LeadHeader, ContactInfo, EnrichmentSnapshot, ScoreBreakdown, PainSignals, DraftPreview, PromptOverrides, Notes, ActivityTimeline)

Each sub-component follows the pattern: display current value, click-to-edit inline, on save calls `onUpdate({ field: newValue })`. All use `InlineEdit` helper.

- [ ] **Step 4: Write `src/components/common/InlineEdit.jsx`** — generic inline edit: shows value, on click turns into input/textarea, Enter/blur saves, Escape cancels
- [ ] **Step 5: Write `src/components/common/Badge.jsx`** — tier badge (A/B/C with colors)
- [ ] **Step 6: Verify drawer opens when card is clicked on Dashboard**

---

### Task 9: Lead Page — Full Detail View

**Files:**
- Create: `src/components/LeadPage/LeadPage.jsx`
- Create: `src/components/LeadPage/IntelligencePanel.jsx`
- Create: `src/components/LeadPage/DraftingWorkspace.jsx`
- Create: `src/components/LeadPage/LeadPage.module.css`

**Steps:**
- [ ] **Step 1: Write `src/components/LeadPage/IntelligencePanel.jsx`** — shows enrichment evidence, score breakdown, pain signals, source data in a read-heavy panel
- [ ] **Step 2: Write `src/components/LeadPage/DraftingWorkspace.jsx`** — shows draft subject/body, prompt overrides, editable fields for draft content
- [ ] **Step 3: Write `src/components/LeadPage/LeadPage.jsx`** — two-panel layout (top: IntelligencePanel, bottom: DraftingWorkspace), with lead data fetched by `useQuery(['leads', id])`
- [ ] **Step 4: Write `src/components/LeadPage/LeadPage.module.css`** — split panel styling, full-page layout
- [ ] **Step 5: Add route `/leads/:id` in App.jsx pointing to `src/pages/LeadDetail.jsx`**
- [ ] **Step 6: Verify expanding drawer navigates to full lead page**

---

### Task 10: Lead Stage Move + Warning Dialogs

**Files:**
- Create: `src/components/common/WarningDialog.jsx`
- Modify: `src/components/Drawer/Drawer.jsx` (add warning before stage move)
- Modify: `src/components/Board/LeadCard.jsx` (add drag-and-drop for stage change)

**Steps:**
- [ ] **Step 1: Write `src/components/common/WarningDialog.jsx`**
```jsx
export default function WarningDialog({ title, message, onConfirm, onCancel }) {
  return (
    <div className={styles.backdrop}>
      <div className={styles.dialog}>
        <div className={styles.dialogTitle}>{title}</div>
        <div className={styles.dialogMessage}>{message}</div>
        <div className={styles.dialogActions}>
          <button className={styles.cancelBtn} onClick={onCancel}>Cancel</button>
          <button className={styles.confirmBtn} onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  )
}
```
- [ ] **Step 2: Modify Drawer stage buttons to trigger WarningDialog when moving backward (e.g., pending → qualified is forward, qualified → sourced is backward)**
- [ ] **Step 3: Add keyboard shortcut to Drawer for stage moves**
- [ ] **Step 4: Test warning dialogs by moving leads backward**

---

### Task 11: Search + Quick Filters + Saved Views

**Files:**
- Modify: `src/pages/Dashboard.jsx` (add filter bar)
- Modify: `src/pages/Leads.jsx` (add search + filters)
- Create: `src/hooks/useLeadFilters.js`

**Steps:**
- [ ] **Step 1: Write filter state logic in Dashboard with stage filter chips, tier filter**
- [ ] **Step 2: Add saved views dropdown (stores filter config to localStorage)**
- [ ] **Step 3: Implement Leads list page with full-text search via `leadsApi.search()`**
- [ ] **Step 4: Verify search filters Board cards in real time**

---

### Task 12: Approval Inbox Screen

**Files:**
- Create: `src/components/ApprovalInbox/ApprovalInbox.jsx`
- Create: `src/components/ApprovalInbox/ApprovalCard.jsx`
- Create: `src/components/ApprovalInbox/ApprovalInbox.module.css`

**Steps:**
- [ ] **Step 1: Write `src/pages/ApprovalInbox.jsx`** — fetches via `useQuery(['approvals'])` from `approvalsApi.list()`
- [ ] **Step 2: Write `ApprovalCard.jsx`** — shows lead name, score, draft preview, urgency indicator, action buttons (Approve, Edit, Kill)
- [ ] **Step 3: Implement approve/reject actions with `useMutation` + `queryClient.invalidateQueries`**
- [ ] **Step 4: Sort by urgency, score, freshness by default**
- [ ] **Step 5: Verify approval inbox renders at `/approvals`**

---

### Task 13: Ops Console Screen

**Files:**
- Create: `src/pages/OpsConsole.jsx`
- Create: `src/hooks/useJobs.js`

**Steps:**
- [ ] **Step 1: Write `src/hooks/useJobs.js`** — fetches from `/api/runs` and job queue endpoints
- [ ] **Step 2: Write `src/pages/OpsConsole.jsx`** — shows jobs table (id, type, status, attempts, created, updated), retry button, cancel button
- [ ] **Step 3: Show queue health (BullMQ stats via `/api/dashboard` or `/api/ops/queue`)**
- [ ] **Step 4: Add log viewer for selected job**
- [ ] **Step 5: Verify Ops Console renders at `/ops`**

---

### Task 14: Settings Screen

**Files:**
- Create: `src/pages/Settings.jsx`
- Create: `src/hooks/useSettings.js`

**Steps:**
- [ ] **Step 1: Write `src/hooks/useSettings.js`** — fetch `/api/settings`, mutate via PUT
- [ ] **Step 2: Write `src/pages/Settings.jsx`** — sections for: Global Prompts (qualifier prompt, writer prompt), Routing Rules, Scoring Knobs, Source Toggles, API Status
- [ ] **Step 3: Implement inline editing for prompt fields with save/cancel**
- [ ] **Step 4: Show API connection status (green/red indicator)**
- [ ] **Step 5: Verify Settings renders at `/settings`**

---

### Task 15: Preview Deploy

**Files:**
- Modify: `package.json` (update preview script if needed)
- Run: `npm run build && npm run preview`

**Steps:**
- [ ] **Step 1: Run `npm run build`** — verify no build errors
- [ ] **Step 2: Run `npm run preview`** — verify static server starts on `0.0.0.0:4173`
- [ ] **Step 3: Confirm preview URL is accessible from machine's external interface**
- [ ] **Step 4: Take screenshot of Dashboard as deliverable**
- [ ] **Step 5: Note preview URL for remote review**

---

## Verification Checklist

Before declaring Phase A + B complete, confirm all 15 tasks:

- [ ] 1. Vite + React project initialized and dev server running
- [ ] 2. Routing working — all 5 nav routes respond
- [ ] 3. Layout renders with sidebar, content area, page title
- [ ] 4. API client configured with base URL from env var
- [ ] 5. Board renders with 5 columns and lead cards (or empty state)
- [ ] 6. Top bar Run Pipeline button triggers `POST /api/runs`
- [ ] 7. Command center rows render (machine health, output, operator alerts)
- [ ] 8. Clicking a card opens the right-side Drawer
- [ ] 9. Drawer has all sub-sections: Header, Contact, Enrichment, Score, Pain, Draft, Overrides, Notes, Timeline
- [ ] 10. Drawer has "Expand to full page" link
- [ ] 11. Full lead page renders with IntelligencePanel + DraftingWorkspace split
- [ ] 12. Inline edit works on at least one field in the drawer (e.g., notes)
- [ ] 13. Stage-move buttons exist in drawer footer
- [ ] 14. Warning dialog appears when moving a lead backward
- [ ] 15. Approval Inbox, Ops Console, and Settings pages each render without error

---

## Open Questions (resolved during planning, not blocking)

1. **Visual style:** dark theme with `--color-bg: #0f1117` baseline — confirmed in Task 2 global.css
2. **Charts:** command center uses simple metric blocks — no charting library needed for Phase A+B
3. **Live updates:** polling every 30s via React Query `refetchInterval` — sufficient for day 1
4. **Preview URL:** `http://<dellrack-ip>:4173` — documented in deploy notes

---

**Plan complete.** Two execution options:
1. **Subagent-Driven (recommended)** — dispatch fresh subagent per task, review between tasks
2. **Inline Execution** — execute tasks in this session using executing-plans