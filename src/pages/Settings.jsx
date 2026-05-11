import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '../api/client'
import styles from './Settings.module.css'

export default function Settings() {
  const queryClient = useQueryClient()

  const { data: settings, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: () => apiClient.get('/api/settings')
  })

  const updateMutation = useMutation({
    mutationFn: (data) => apiClient.put('/api/settings', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['settings'] })
  })

  const [activeSection, setActiveSection] = useState('prompts')

  if (isLoading) return <div className={styles.loading}>Loading settings…</div>

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Settings</h1>

      <div className={styles.layout}>
        <nav className={styles.nav}>
          <button className={`${styles.navBtn} ${activeSection === 'prompts' ? styles.active : ''}`} onClick={() => setActiveSection('prompts')}>Prompts</button>
          <button className={`${styles.navBtn} ${activeSection === 'routing' ? styles.active : ''}`} onClick={() => setActiveSection('routing')}>Routing</button>
          <button className={`${styles.navBtn} ${activeSection === 'scoring' ? styles.active : ''}`} onClick={() => setActiveSection('scoring')}>Scoring</button>
          <button className={`${styles.navBtn} ${activeSection === 'sources' ? styles.active : ''}`} onClick={() => setActiveSection('sources')}>Sources</button>
          <button className={`${styles.navBtn} ${activeSection === 'api' ? styles.active : ''}`} onClick={() => setActiveSection('api')}>API Status</button>
        </nav>

        <div className={styles.content}>
          {activeSection === 'prompts' && (
            <PromptSettings settings={settings} onSave={updateMutation.mutate} />
          )}
          {activeSection === 'routing' && (
            <RoutingSettings settings={settings} onSave={updateMutation.mutate} />
          )}
          {activeSection === 'scoring' && (
            <ScoringSettings settings={settings} onSave={updateMutation.mutate} />
          )}
          {activeSection === 'sources' && (
            <SourceToggles settings={settings} onSave={updateMutation.mutate} />
          )}
          {activeSection === 'api' && (
            <ApiStatus />
          )}
        </div>
      </div>
    </div>
  )
}

function PromptSettings({ settings, onSave }) {
  const qualifier = settings?.prompts?.qualifier || ''
  const writer = settings?.prompts?.writer || ''

  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>Global Prompts</h2>

      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Qualifier Prompt</label>
        <textarea
          className={styles.textarea}
          defaultValue={qualifier}
          onBlur={(e) => onSave({ prompts: { qualifier: e.target.value } })}
          rows={6}
        />
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Writer Prompt</label>
        <textarea
          className={styles.textarea}
          defaultValue={writer}
          onBlur={(e) => onSave({ prompts: { writer: e.target.value } })}
          rows={6}
        />
      </div>
    </div>
  )
}

function RoutingSettings({ settings, onSave }) {
  const rules = settings?.routingRules || []

  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>Routing Rules</h2>
      {rules.length === 0 ? (
        <div className={styles.empty}>No routing rules configured</div>
      ) : (
        rules.map((rule, i) => (
          <div key={i} className={styles.ruleRow}>
            <span className={styles.ruleCondition}>{rule.condition || rule.source}</span>
            <span className={styles.ruleArrow}>→</span>
            <span className={styles.ruleAction}>{rule.action || rule.stage}</span>
          </div>
        ))
      )}
    </div>
  )
}

function ScoringSettings({ settings, onSave }) {
  const knobs = settings?.scoringKnobs || {}

  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>Scoring Knobs</h2>
      {Object.entries(knobs).map(([key, val]) => (
        <div key={key} className={styles.knobRow}>
          <span className={styles.knobLabel}>{key}</span>
          <input
            type="number"
            className={styles.knobInput}
            defaultValue={val}
            onBlur={(e) => onSave({ scoringKnobs: { [key]: parseFloat(e.target.value) } })}
          />
        </div>
      ))}
    </div>
  )
}

function SourceToggles({ settings, onSave }) {
  const sources = settings?.sourceToggles || {}

  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>Source Toggles</h2>
      {Object.entries(sources).length === 0 ? (
        <div className={styles.empty}>No source toggles configured</div>
      ) : (
        Object.entries(sources).map(([source, enabled]) => (
          <div key={source} className={styles.toggleRow}>
            <span className={styles.toggleLabel}>{source}</span>
            <button
              className={`${styles.toggleBtn} ${enabled ? styles.enabled : ''}`}
              onClick={() => onSave({ sourceToggles: { [source]: !enabled } })}
            >
              {enabled ? 'ON' : 'OFF'}
            </button>
          </div>
        ))
      )}
    </div>
  )
}

function ApiStatus() {
  const { data: health, isLoading } = useQuery({
    queryKey: ['apiHealth'],
    queryFn: () => apiClient.get('/api/health'),
    refetchInterval: 30000
  })

  if (isLoading) return <div className={styles.loading}>Checking API…</div>

  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>API Status</h2>
      <div className={styles.statusRow}>
        <span className={styles.statusDot} data-ok={health ? 'true' : 'false'} />
        <span className={styles.statusLabel}>
          {health ? 'Connected' : 'Disconnected'}
        </span>
      </div>
    </div>
  )
}